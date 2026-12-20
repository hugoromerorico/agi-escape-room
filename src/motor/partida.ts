// Lógica pura de la partida: máquina de fases, validación de respuestas,
// pistas, inventario, votación y pulsación simultánea.
// Las funciones modifican el estado recibido; el Durable Object lo guarda después.

import type {
  AccionGM,
  AccionJugador,
  Aviso,
  Documento,
  Estado,
  EstadoPrueba,
  Fase,
  FasePruebas,
  Guion,
  PuestoId,
  Prueba,
} from "./tipos";

const MAX_INTENTOS = 40;
const MAX_MENSAJES = 200;

/** Minúsculas, sin tildes, sin espacios ni signos. */
export function normalizar(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9ñ]/g, "");
}

export function crearEstado(guion: Guion, id: string, ahora: number): Estado {
  const estado: Estado = {
    version: 1,
    id,
    creada: ahora,
    fase: -1,
    faseInicio: null,
    cuentaFin: null,
    listos: [],
    pruebas: {},
    votacion: { ronda: 1, votos: {}, ultimo: null },
    inventario: [],
    abiertos: [],
    mensajes: [],
    sigMensaje: 1,
    pistasAuto: true,
  };
  for (const p of guion.pruebas) estado.pruebas[p.id] = pruebaVacia();
  return estado;
}

function pruebaVacia(): EstadoPrueba {
  return {
    inicio: null,
    resuelta: false,
    resueltaEn: null,
    pistas: 0,
    pulsacionAbierta: false,
    pulsaciones: {},
    pulsacionFallida: false,
    intentos: [],
  };
}

// ---------- Consultas ----------

export function faseActual(estado: Estado, guion: Guion): Fase | null {
  return guion.fases[estado.fase] ?? null;
}

export function prueba(guion: Guion, id: string): Prueba {
  const p = guion.pruebas.find((x) => x.id === id);
  if (!p) throw new Error(`Prueba desconocida: ${id}`);
  return p;
}

export function equipoDe(guion: Guion, p: Prueba): PuestoId[] {
  return p.equipo.length ? p.equipo : guion.puestos.map((x) => x.id);
}

function pruebaActiva(estado: Estado, guion: Guion, id: string): Prueba | null {
  const fase = faseActual(estado, guion);
  if (fase?.tipo !== "pruebas" || !fase.pruebas.includes(id)) return null;
  return prueba(guion, id);
}

export function tieneHerramienta(estado: Estado, herramienta: string): boolean {
  return estado.inventario.some((i) => i.herramienta === herramienta);
}

export function nombreHerramienta(guion: Guion, id: string): string {
  return guion.herramientas.find((h) => h.id === id)?.nombre ?? id;
}

export function nombrePuesto(guion: Guion, id: PuestoId | null): string {
  if (!id) return "Todos";
  return guion.puestos.find((p) => p.id === id)?.nombre ?? id;
}

/** Documentos que un puesto puede usar ahora (ficha + pruebas de la fase actual). */
export function documentosActivos(estado: Estado, guion: Guion, puesto: PuestoId): Documento[] {
  const docs = [...(guion.puestos.find((p) => p.id === puesto)?.ficha.documentos ?? [])];
  const fase = faseActual(estado, guion);
  if (fase?.tipo === "pruebas") {
    for (const id of fase.pruebas) docs.push(...(prueba(guion, id).documentos[puesto] ?? []));
  }
  return docs;
}

// ---------- Mensajes ----------

export function enviarMensaje(estado: Estado, ahora: number, voz: string, texto: string, para: PuestoId[] | null) {
  estado.mensajes.push({ id: estado.sigMensaje++, en: ahora, voz, texto, para });
  if (estado.mensajes.length > MAX_MENSAJES) estado.mensajes.splice(0, estado.mensajes.length - MAX_MENSAJES);
}

// ---------- Fases ----------

export function entrarEnFase(estado: Estado, guion: Guion, indice: number, ahora: number) {
  const fase = guion.fases[indice];
  if (!fase) return;
  estado.fase = indice;
  estado.faseInicio = ahora;
  estado.listos = [];
  estado.cuentaFin = fase.cuentaAtrasSeg ? ahora + fase.cuentaAtrasSeg * 1000 : null;
  for (const h of fase.alEntrar?.herramientas ?? []) darHerramienta(estado, guion, h, null, ahora, false);
  if (fase.tipo === "pruebas") {
    for (const id of fase.pruebas) {
      const ep = estado.pruebas[id];
      if (ep.inicio === null) ep.inicio = ahora;
    }
    // Si se entra en una fase cuyas pruebas ya están resueltas (salto del GM), no se queda atascada.
    if (fase.pruebas.every((id) => estado.pruebas[id].resuelta)) avanzar(estado, guion, ahora);
  }
  if (fase.tipo === "votacion") {
    estado.votacion = { ronda: 1, votos: {}, ultimo: null };
  }
}

export function avanzar(estado: Estado, guion: Guion, ahora: number) {
  if (estado.fase + 1 < guion.fases.length) entrarEnFase(estado, guion, estado.fase + 1, ahora);
}

// ---------- Herramientas ----------

function darHerramienta(
  estado: Estado,
  guion: Guion,
  herramienta: string,
  custodio: PuestoId | null,
  ahora: number,
  anunciar = true,
) {
  if (tieneHerramienta(estado, herramienta)) return;
  estado.inventario.push({ herramienta, custodio, en: ahora });
  if (anunciar) {
    const quien = custodio ? nombrePuesto(guion, custodio) : "El grupo";
    enviarMensaje(estado, ahora, "sistema", `${quien} ha conseguido: ${nombreHerramienta(guion, herramienta)}.`, null);
  }
}

// ---------- Pruebas ----------

function resolverPrueba(estado: Estado, guion: Guion, p: Prueba, ahora: number) {
  const ep = estado.pruebas[p.id];
  if (ep.resuelta) return;
  ep.resuelta = true;
  ep.resueltaEn = ahora;
  ep.pulsacionAbierta = false;
  ep.pulsaciones = {};
  for (const r of p.recompensas) darHerramienta(estado, guion, r.herramienta, r.custodio, ahora);
  const fase = faseActual(estado, guion);
  if (fase?.tipo === "pruebas" && fase.pruebas.every((id) => estado.pruebas[id].resuelta)) {
    avanzar(estado, guion, ahora);
  }
}

function enviarPista(estado: Estado, guion: Guion, p: Prueba, ahora: number): boolean {
  const ep = estado.pruebas[p.id];
  const pista = p.pistas[ep.pistas];
  if (!pista) return false;
  ep.pistas++;
  enviarMensaje(estado, ahora, p.voz, pista.texto, p.equipo.length ? [...p.equipo] : null);
  return true;
}

function responder(estado: Estado, guion: Guion, puesto: PuestoId, id: string, respuesta: string, ahora: number): Aviso {
  const p = pruebaActiva(estado, guion, id);
  if (!p) return { ok: false, texto: "Esa prueba no está abierta." };
  if (!equipoDe(guion, p).includes(puesto)) return { ok: false, texto: "Esta prueba es de otro equipo." };
  const ep = estado.pruebas[id];
  if (ep.resuelta || ep.pulsacionAbierta) return { ok: true, texto: "Ya está resuelta." };
  const r = normalizar(respuesta);
  if (!r) return { ok: false, texto: "Escribe una respuesta." };
  const ok = p.soluciones.some((s) => normalizar(s) === r);
  ep.intentos.push({ puesto, respuesta: respuesta.slice(0, 80), en: ahora, ok });
  if (ep.intentos.length > MAX_INTENTOS) ep.intentos.shift();
  if (ok) {
    if (p.pulsacion) {
      ep.pulsacionAbierta = true;
      return { ok: true, texto: p.pulsacion.instruccion, voz: p.voz };
    }
    resolverPrueba(estado, guion, p, ahora);
    return { ok: true, texto: p.resuelta, voz: p.voz };
  }
  const trampa = p.trampas.find((t) => normalizar(t.respuesta) === r);
  return { ok: false, texto: trampa ? trampa.texto : p.fallo, voz: p.voz };
}

function pulsar(estado: Estado, guion: Guion, puesto: PuestoId, id: string, ahora: number): Aviso | null {
  const p = pruebaActiva(estado, guion, id);
  const ep = estado.pruebas[id];
  if (!p?.pulsacion || !ep?.pulsacionAbierta) return { ok: false, texto: "Todavía no." };
  const ventana = p.pulsacion.ventanaSeg * 1000;
  for (const [k, t] of Object.entries(ep.pulsaciones)) if (ahora - t > ventana) delete ep.pulsaciones[k];
  ep.pulsaciones[puesto] = ahora;
  ep.pulsacionFallida = false;
  if (equipoDe(guion, p).every((x) => ep.pulsaciones[x] !== undefined)) {
    resolverPrueba(estado, guion, p, ahora);
  }
  return null;
}

function usarHerramienta(estado: Estado, guion: Guion, puesto: PuestoId, herramienta: string, docId: string): Aviso {
  const doc = documentosActivos(estado, guion, puesto).find((d) => d.id === docId);
  if (!doc?.requiere) return { ok: false, texto: "No hay nada que abrir." };
  if (estado.abiertos.includes(doc.id)) return { ok: true, texto: "Ya está abierto." };
  if (!tieneHerramienta(estado, herramienta)) return { ok: false, texto: "Esa herramienta no está en el kit." };
  if (doc.requiere !== herramienta) return { ok: false, texto: `Con ${nombreHerramienta(guion, herramienta).toLowerCase()} no se abre.` };
  estado.abiertos.push(doc.id);
  return { ok: true, texto: `Abierto con ${nombreHerramienta(guion, herramienta).toLowerCase()}.` };
}

// ---------- Votación ----------

function votar(estado: Estado, guion: Guion, puesto: PuestoId, candidato: string, ahora: number): Aviso | null {
  const fase = faseActual(estado, guion);
  if (fase?.tipo !== "votacion") return { ok: false, texto: "No hay votación abierta." };
  if (!fase.votacion.candidatos.some((c) => c.id === candidato)) return { ok: false, texto: "Candidato desconocido." };
  estado.votacion.votos[puesto] = candidato;
  if (guion.puestos.every((p) => estado.votacion.votos[p.id] !== undefined)) cerrarVotacion(estado, guion, ahora, null);
  return null;
}

/** Cierra la ronda. `forzado` fija el ganador (lo usa el GM). */
function cerrarVotacion(estado: Estado, guion: Guion, ahora: number, forzado: string | null) {
  const fase = faseActual(estado, guion);
  if (fase?.tipo !== "votacion") return;
  const v = fase.votacion;
  const recuento: Record<string, number> = {};
  for (const c of Object.values(estado.votacion.votos)) recuento[c] = (recuento[c] ?? 0) + 1;
  let ganador = forzado;
  if (!ganador) {
    for (const [c, n] of Object.entries(recuento)) if (n >= v.mayoria) ganador = c;
  }
  if (ganador === v.objetivo) {
    avanzar(estado, guion, ahora);
    return;
  }
  const texto = ganador ? (v.candidatos.find((c) => c.id === ganador)?.respuesta ?? v.sinMayoria) : v.sinMayoria;
  estado.votacion = { ronda: estado.votacion.ronda + 1, votos: {}, ultimo: { ganador, recuento, texto } };
}

// ---------- Entradas ----------

export function accionJugador(estado: Estado, guion: Guion, puesto: PuestoId, a: AccionJugador, ahora: number): Aviso | null {
  if (!guion.puestos.some((p) => p.id === puesto)) return { ok: false, texto: "Puesto desconocido." };
  switch (a.t) {
    case "listo": {
      const fase = faseActual(estado, guion);
      if (fase?.tipo !== "narrativa") return null;
      if (!estado.listos.includes(puesto)) estado.listos.push(puesto);
      if (guion.puestos.every((p) => estado.listos.includes(p.id))) avanzar(estado, guion, ahora);
      return null;
    }
    case "responder":
      return responder(estado, guion, puesto, a.prueba, String(a.respuesta ?? ""), ahora);
    case "usar":
      return usarHerramienta(estado, guion, puesto, a.herramienta, a.documento);
    case "votar":
      return votar(estado, guion, puesto, a.candidato, ahora);
    case "pulsar":
      return pulsar(estado, guion, puesto, a.prueba, ahora);
    default:
      return { ok: false, texto: "Acción desconocida." };
  }
}

export function accionGM(estado: Estado, guion: Guion, a: AccionGM, ahora: number): Aviso | null {
  switch (a.t) {
    case "iniciar":
      if (estado.fase === -1) entrarEnFase(estado, guion, 0, ahora);
      return null;
    case "avanzar":
      avanzar(estado, guion, ahora);
      return null;
    case "irAFase":
      if (a.fase >= 0 && a.fase < guion.fases.length) entrarEnFase(estado, guion, a.fase, ahora);
      return null;
    case "resolverPrueba": {
      const p = guion.pruebas.find((x) => x.id === a.prueba);
      if (!p) return { ok: false, texto: "Prueba desconocida." };
      resolverPrueba(estado, guion, p, ahora);
      return null;
    }
    case "pista": {
      const p = pruebaActiva(estado, guion, a.prueba);
      if (!p) return { ok: false, texto: "Esa prueba no está en curso." };
      return enviarPista(estado, guion, p, ahora) ? null : { ok: false, texto: "No quedan pistas." };
    }
    case "mensaje": {
      const texto = String(a.texto ?? "").trim().slice(0, 1000);
      if (!texto) return { ok: false, texto: "Mensaje vacío." };
      const voz = guion.voces[a.voz] ? a.voz : "sistema";
      enviarMensaje(estado, ahora, voz, texto, a.para?.length ? a.para : null);
      return null;
    }
    case "darHerramienta":
      if (!guion.herramientas.some((h) => h.id === a.herramienta)) return { ok: false, texto: "Herramienta desconocida." };
      darHerramienta(estado, guion, a.herramienta, a.custodio, ahora);
      return null;
    case "quitarHerramienta":
      estado.inventario = estado.inventario.filter((i) => i.herramienta !== a.herramienta);
      return null;
    case "cerrarVotacion":
      cerrarVotacion(estado, guion, ahora, null);
      return null;
    case "forzarVoto":
      cerrarVotacion(estado, guion, ahora, a.candidato);
      return null;
    case "ampliarCuenta":
      estado.cuentaFin = Math.max(estado.cuentaFin ?? ahora, ahora) + a.segundos * 1000;
      return null;
    case "pistasAuto":
      estado.pistasAuto = a.activas;
      return null;
    case "reiniciarPuesto":
      estado.listos = estado.listos.filter((p) => p !== a.puesto);
      delete estado.votacion.votos[a.puesto];
      for (const ep of Object.values(estado.pruebas)) delete ep.pulsaciones[a.puesto];
      return null;
    case "reiniciarPartida": {
      // Conserva el código de la partida: la URL compartida sigue valiendo.
      const limpio = crearEstado(guion, estado.id, estado.creada);
      Object.assign(estado, limpio);
      return null;
    }
    default:
      return { ok: false, texto: "Acción desconocida." };
  }
}

// ---------- Tiempo ----------

/** Procesa lo que vence por tiempo. Devuelve true si algo cambió. */
export function tick(estado: Estado, guion: Guion, ahora: number): boolean {
  let cambio = false;
  const fase = faseActual(estado, guion);
  if (!fase) return false;

  if (fase.tipo === "pruebas") {
    for (const id of fase.pruebas) {
      const p = prueba(guion, id);
      const ep = estado.pruebas[id];
      if (ep.resuelta || ep.inicio === null) continue;
      if (estado.pistasAuto) {
        while (p.pistas[ep.pistas] && ep.inicio + p.pistas[ep.pistas].minuto * 60_000 <= ahora) {
          enviarPista(estado, guion, p, ahora);
          cambio = true;
        }
      }
      if (p.pulsacion) {
        const ts = Object.values(ep.pulsaciones);
        if (ts.length && Math.min(...ts) + p.pulsacion.ventanaSeg * 1000 <= ahora) {
          ep.pulsaciones = {};
          ep.pulsacionFallida = true;
          cambio = true;
        }
      }
    }
  }

  if (fase.autoAvanceSeg && estado.faseInicio !== null && estado.faseInicio + fase.autoAvanceSeg * 1000 <= ahora) {
    avanzar(estado, guion, ahora);
    cambio = true;
  }
  return cambio;
}

/** Próximo instante en que `tick` tiene algo que hacer. */
export function siguienteAlarma(estado: Estado, guion: Guion): number | null {
  const fase = faseActual(estado, guion);
  if (!fase) return null;
  const tiempos: number[] = [];
  if (fase.tipo === "pruebas") {
    for (const id of (fase as FasePruebas).pruebas) {
      const p = prueba(guion, id);
      const ep = estado.pruebas[id];
      if (ep.resuelta || ep.inicio === null) continue;
      const sig = p.pistas[ep.pistas];
      if (sig && estado.pistasAuto) tiempos.push(ep.inicio + sig.minuto * 60_000);
      const ts = Object.values(ep.pulsaciones);
      if (p.pulsacion && ts.length) tiempos.push(Math.min(...ts) + p.pulsacion.ventanaSeg * 1000);
    }
  }
  if (fase.autoAvanceSeg && estado.faseInicio !== null) tiempos.push(estado.faseInicio + fase.autoAvanceSeg * 1000);
  return tiempos.length ? Math.min(...tiempos) : null;
}
