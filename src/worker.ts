// Worker: sirve la web estática, crea partidas y conecta los WebSockets con el Durable Object de cada partida.

import { DurableObject } from "cloudflare:workers";
import { guion } from "../content/desconexion";
import { BASE, partesRuta } from "./base";
import { accionGM, accionJugador, crearEstado, siguienteAlarma, tick } from "./motor/partida";
import type { AccionGM, AccionJugador, Estado, PuestoId } from "./motor/tipos";
import { vistaGM, vistaJugador } from "./motor/vistas";

export interface Env {
  ASSETS: Fetcher;
  PARTIDA: DurableObjectNamespace<Partida>;
  GM_CLAVE: string;
}

const ALFABETO = "abcdefghjkmnpqrstuvwxyz23456789";

function aleatorio(n: number): string {
  const bytes = crypto.getRandomValues(new Uint8Array(n));
  return Array.from(bytes, (b) => ALFABETO[b % ALFABETO.length]).join("");
}

function claveValida(env: Env, clave: string | null): boolean {
  if (!env.GM_CLAVE || !clave) return false;
  const a = new TextEncoder().encode(clave);
  const b = new TextEncoder().encode(env.GM_CLAVE);
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

const json = (data: unknown, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8" } });

function servirPagina(req: Request, env: Env, pagina: string): Promise<Response> {
  const url = new URL(req.url);
  // Sin ".html": el servidor de estáticos sirve /agi/x.html en /agi/x.
  url.pathname = pagina;
  return env.ASSETS.fetch(new Request(url, req));
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const partes = partesRuta(url.pathname);
    // En producción solo llegan rutas de BASE; en local, la raíz lleva a la portada.
    if (partes === null) {
      if (url.pathname === "/") return Response.redirect(new URL(BASE, url).toString(), 302);
      return new Response("No encontrado", { status: 404 });
    }

    if (partes[0] === "api") {
      // POST /api/partidas → crea una partida nueva (solo GM)
      if (partes[1] === "partidas" && partes.length === 2 && req.method === "POST") {
        const clave = req.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? null;
        if (!claveValida(env, clave)) return json({ error: "Clave incorrecta" }, 401);
        const id = aleatorio(6);
        const stub = env.PARTIDA.get(env.PARTIDA.idFromName(id));
        await stub.iniciar(id);
        return json({ id });
      }
      // GET /api/partidas/:id → nombres de los puestos para la pantalla de elegir
      if (partes[1] === "partidas" && partes.length === 3 && req.method === "GET") {
        if (!/^[a-z0-9]{4,12}$/.test(partes[2])) return json({ error: "Partida no encontrada" }, 404);
        const resumen = await env.PARTIDA.get(env.PARTIDA.idFromName(partes[2])).resumen();
        return resumen ? json(resumen) : json({ error: "Partida no encontrada" }, 404);
      }
      // GET /api/partidas/:id/ws?puesto=… (jugador) o ?clave=… (GM)
      if (partes[1] === "partidas" && partes[3] === "ws" && partes.length === 4) {
        if (req.headers.get("upgrade") !== "websocket") return new Response("Se esperaba WebSocket", { status: 426 });
        const id = partes[2];
        if (!/^[a-z0-9]{4,12}$/.test(id)) return new Response("Partida no válida", { status: 404 });
        const clave = url.searchParams.get("clave");
        const puesto = url.searchParams.get("puesto");
        const destino = new URL("https://partida/ws");
        if (clave !== null) {
          if (!claveValida(env, clave)) return new Response("Clave incorrecta", { status: 401 });
          destino.searchParams.set("rol", "gm");
        } else if (puesto) {
          destino.searchParams.set("puesto", puesto);
        } else {
          return new Response("Falta el puesto", { status: 400 });
        }
        const stub = env.PARTIDA.get(env.PARTIDA.idFromName(id));
        return stub.fetch(new Request(destino, req));
      }
      return json({ error: "No encontrado" }, 404);
    }

    if (partes[0] === "p" && (partes.length === 2 || partes.length === 3)) return servirPagina(req, env, `${BASE}/jugador`);
    if (partes[0] === "gm" && partes.length <= 2) return servirPagina(req, env, `${BASE}/gm`);
    return env.ASSETS.fetch(req);
  },
} satisfies ExportedHandler<Env>;

interface Adjunto {
  rol: "gm" | "jugador";
  puesto?: PuestoId;
}

export class Partida extends DurableObject<Env> {
  private estado: Estado | null = null;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      this.estado = (await ctx.storage.get<Estado>("estado")) ?? null;
    });
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  }

  /** Crea el estado inicial de la partida. */
  async iniciar(id: string): Promise<void> {
    if (this.estado) return;
    this.estado = crearEstado(guion, id, Date.now());
    await this.guardar();
  }

  /** Lo que necesita la pantalla de elegir nombre: sin nada del guion salvo los nombres. */
  async resumen(): Promise<{ titulo: string; puestos: { id: PuestoId; nombre: string; conectado: boolean }[] } | null> {
    if (!this.estado) return null;
    const conectados = this.conectados();
    return {
      titulo: guion.titulo,
      puestos: guion.puestos.map((p) => ({ id: p.id, nombre: p.nombre, conectado: conectados[p.id] > 0 })),
    };
  }

  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    if (!this.estado) return new Response("Partida no encontrada", { status: 404 });
    let adjunto: Adjunto;
    if (url.searchParams.get("rol") === "gm") {
      adjunto = { rol: "gm" };
    } else {
      const puesto = url.searchParams.get("puesto") ?? "";
      if (!guion.puestos.some((p) => p.id === puesto)) return new Response("Puesto no válido", { status: 404 });
      adjunto = { rol: "jugador", puesto };
    }
    const { 0: cliente, 1: servidor } = new WebSocketPair();
    this.ctx.acceptWebSocket(servidor, [adjunto.rol === "gm" ? "gm" : `p:${adjunto.puesto}`]);
    servidor.serializeAttachment(adjunto);
    const ahora = Date.now();
    servidor.send(JSON.stringify(this.vista(adjunto, ahora)));
    this.difundirGM(ahora);
    return new Response(null, { status: 101, webSocket: cliente });
  }

  async webSocketMessage(ws: WebSocket, mensaje: string | ArrayBuffer) {
    if (!this.estado || typeof mensaje !== "string" || mensaje.length > 4000) return;
    let accion: { t?: string };
    try {
      accion = JSON.parse(mensaje);
    } catch {
      return;
    }
    const adjunto = ws.deserializeAttachment() as Adjunto;
    const ahora = Date.now();
    tick(this.estado, guion, ahora);
    if (adjunto.rol === "gm") {
      const a = accion as AccionGM;
      const aviso = accionGM(this.estado, guion, a, ahora);
      if (aviso) ws.send(JSON.stringify({ t: "aviso", ...aviso }));
      if (a.t === "reiniciarPuesto") {
        for (const s of this.ctx.getWebSockets(`p:${a.puesto}`)) s.send(JSON.stringify({ t: "recargar" }));
      }
      if (a.t === "reiniciarPartida") {
        for (const s of this.ctx.getWebSockets()) if (s !== ws) s.send(JSON.stringify({ t: "recargar" }));
      }
    } else if (adjunto.puesto) {
      const aviso = accionJugador(this.estado, guion, adjunto.puesto, accion as AccionJugador, ahora);
      if (aviso) ws.send(JSON.stringify({ t: "aviso", ...aviso }));
    }
    await this.guardar();
    this.difundir(ahora);
  }

  async webSocketClose(ws: WebSocket, code: number) {
    try {
      ws.close(code === 1005 ? 1000 : code, "adiós");
    } catch {
      // ya cerrado
    }
    this.difundirGM(Date.now());
  }

  async webSocketError() {
    this.difundirGM(Date.now());
  }

  async alarm() {
    if (!this.estado) return;
    const ahora = Date.now();
    if (tick(this.estado, guion, ahora)) {
      await this.guardar();
      this.difundir(ahora);
    } else {
      await this.programarAlarma();
    }
  }

  private async guardar() {
    if (!this.estado) return;
    await this.ctx.storage.put("estado", this.estado);
    await this.programarAlarma();
  }

  private async programarAlarma() {
    if (!this.estado) return;
    const sig = siguienteAlarma(this.estado, guion);
    if (sig === null) await this.ctx.storage.deleteAlarm();
    else await this.ctx.storage.setAlarm(Math.max(sig, Date.now() + 50));
  }

  private conectados(): Record<PuestoId, number> {
    const c: Record<PuestoId, number> = {};
    for (const p of guion.puestos) c[p.id] = this.ctx.getWebSockets(`p:${p.id}`).length;
    return c;
  }

  private vista(adjunto: Adjunto, ahora: number) {
    if (!this.estado) return { t: "error" };
    if (adjunto.rol === "gm") return vistaGM(this.estado, guion, ahora, this.conectados());
    return vistaJugador(this.estado, guion, adjunto.puesto!, ahora);
  }

  private difundir(ahora: number) {
    const cache = new Map<string, string>();
    for (const ws of this.ctx.getWebSockets()) {
      const adjunto = ws.deserializeAttachment() as Adjunto;
      const clave = adjunto.rol === "gm" ? "gm" : adjunto.puesto!;
      if (!cache.has(clave)) cache.set(clave, JSON.stringify(this.vista(adjunto, ahora)));
      try {
        ws.send(cache.get(clave)!);
      } catch {
        // conexión caída; el cliente se reconectará
      }
    }
  }

  private difundirGM(ahora: number) {
    if (!this.estado) return;
    const datos = JSON.stringify(vistaGM(this.estado, guion, ahora, this.conectados()));
    for (const ws of this.ctx.getWebSockets("gm")) {
      try {
        ws.send(datos);
      } catch {
        // ignorar
      }
    }
  }
}
