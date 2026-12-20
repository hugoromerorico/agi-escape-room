// Utilidades compartidas por la web de jugador y el panel de GM.

type Hijo = Node | string | number | null | undefined | false;
type Attrs = Record<string, string | number | boolean | EventListener | null | undefined>;

/** Crea un elemento. Los textos se insertan como texto, nunca como HTML. */
export function el(tag: string, attrs: Attrs = {}, ...hijos: (Hijo | Hijo[])[]): HTMLElement {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith("on") && typeof v === "function") e.addEventListener(k.slice(2), v as EventListener);
    else if (k === "class") e.className = String(v);
    else if (k === "style") e.setAttribute("style", String(v));
    else if (v === true) e.setAttribute(k, "");
    else if (k === "value") (e as HTMLInputElement).value = String(v);
    else e.setAttribute(k, String(v));
  }
  for (const h of hijos.flat()) {
    if (h === null || h === undefined || h === false) continue;
    e.append(h instanceof Node ? h : document.createTextNode(String(h)));
  }
  return e;
}

export function mmss(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function hora(ts: number): string {
  return new Date(ts).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
}

export interface Conexion {
  enviar(datos: unknown): boolean;
  /** Diferencia entre el reloj del servidor y el local. */
  desfase(): number;
}

/** WebSocket con reconexión automática y ping para mantenerlo vivo. */
export function conectar(
  ruta: string,
  alMensaje: (datos: any) => void,
  alEstado: (conectado: boolean) => void,
): Conexion {
  let ws: WebSocket | null = null;
  let espera = 500;
  let desfase = 0;
  let ping: number | undefined;
  let reintento: number | undefined;

  const abrir = () => {
    const proto = location.protocol === "https:" ? "wss:" : "ws:";
    clearTimeout(reintento);
    const s = new WebSocket(`${proto}//${location.host}${ruta}`);
    ws = s;
    s.onopen = () => {
      espera = 500;
      alEstado(true);
      clearInterval(ping);
      ping = window.setInterval(() => ws?.readyState === WebSocket.OPEN && ws.send("ping"), 20_000);
    };
    s.onmessage = (ev) => {
      if (ev.data === "pong") return;
      let datos: any;
      try {
        datos = JSON.parse(ev.data);
      } catch {
        return;
      }
      if (typeof datos.ahora === "number") desfase = datos.ahora - Date.now();
      alMensaje(datos);
    };
    s.onclose = () => {
      if (s !== ws) return;
      alEstado(false);
      clearInterval(ping);
      reintento = window.setTimeout(abrir, espera);
      espera = Math.min(espera * 2, 5000);
    };
  };
  abrir();

  // Al volver de segundo plano (móvil bloqueado), reconectar ya.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && ws && ws.readyState > WebSocket.OPEN) {
      clearTimeout(reintento);
      abrir();
    }
  });

  return {
    enviar(datos) {
      if (ws?.readyState !== WebSocket.OPEN) return false;
      ws.send(JSON.stringify(datos));
      return true;
    },
    desfase: () => desfase,
  };
}
