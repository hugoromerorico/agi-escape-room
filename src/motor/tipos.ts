// Tipos del guion (content/) y del estado de la partida.
// El guion solo vive en el servidor: el cliente recibe vistas filtradas.

export type PuestoId = string;
export type HerramientaId = string;
export type VozId = string;

// ---------- Guion ----------

export interface Voz {
  nombre: string;
  /** Firma que aparece bajo cada mensaje. */
  firma?: string;
  /** Color del logo y de los mensajes de esta voz. */
  color: string;
  /** Fondo de sus mensajes, si no es el normal. */
  fondo?: string;
}

export interface Texto {
  voz: VozId;
  texto: string;
}

export interface Documento {
  id: string;
  titulo: string;
  cuerpo: string;
  /** Texto en letra pequeña (solo legible en el móvil de quien lo tiene). */
  letraPequena?: string;
  /** Traducción automática que ofrece el asistente (puede ser incompleta a propósito). */
  traduccion?: string;
  /** Mensaje en Morse que el móvil emite con parpadeo y vibración. */
  morse?: string;
  /** Herramienta que hay que usar para abrir este documento. */
  requiere?: HerramientaId;
  /** Texto que se ve mientras el documento está cerrado. */
  cerrado?: string;
}

export interface Ficha {
  personaje: string;
  titulo: string;
  descripcion: string;
  habilidades: { nombre: string; texto: string }[];
  /** Documentos que el puesto ve durante toda la partida. */
  documentos: Documento[];
}

export interface Puesto {
  id: PuestoId;
  nombre: string;
  ficha: Ficha;
}

export interface Herramienta {
  id: HerramientaId;
  nombre: string;
}

export interface Pista {
  /** Minuto desde el inicio de la prueba en que se envía sola. */
  minuto: number;
  texto: string;
}

export interface Trampa {
  respuesta: string;
  texto: string;
}

export interface Prueba {
  id: string;
  titulo: string;
  historia: string;
  /** Puestos que pueden responder. Vacío = todos. */
  equipo: PuestoId[];
  documentos: Record<PuestoId, Documento[]>;
  /** Respuestas aceptadas; se comparan normalizadas. */
  soluciones: string[];
  trampas: Trampa[];
  /** Texto de VERA (u otra voz) ante una respuesta incorrecta sin trampa. */
  fallo: string;
  pistas: Pista[];
  /** Voz con la que llegan las pistas y respuestas. */
  voz: VozId;
  recompensas: { herramienta: HerramientaId; custodio: PuestoId | null }[];
  /** Texto que ve el equipo al resolverla. */
  resuelta: string;
  /** Paso final colectivo: todos los puestos pulsan a la vez. */
  pulsacion?: {
    instruccion: string;
    boton: string;
    herramienta?: HerramientaId;
    ventanaSeg: number;
    reintento: string;
  };
}

export interface Votacion {
  pregunta: string;
  candidatos: { id: string; nombre: string; respuesta: string }[];
  /** Candidato que dispara el avance a la fase siguiente. */
  objetivo: string;
  mayoria: number;
  sinMayoria: string;
}

interface FaseBase {
  id: string;
  titulo: string;
  textos: Texto[];
  /** Texto extra para un puesto concreto en esta fase. */
  textosPorPuesto?: Record<PuestoId, Texto[]>;
  /** Herramientas que entran en el inventario al empezar la fase. */
  alEntrar?: { herramientas: HerramientaId[] };
  /** Avance automático tras estos segundos (además de "todos listos" o el GM). */
  autoAvanceSeg?: number;
  /** Cuenta atrás visible (dramática: al llegar a cero no pasa nada). */
  cuentaAtrasSeg?: number;
  /** Ambiente visual de la pantalla. */
  tono?: "normal" | "alarma" | "final";
}

export interface FaseNarrativa extends FaseBase {
  tipo: "narrativa";
  boton: string;
}

export interface FasePruebas extends FaseBase {
  tipo: "pruebas";
  pruebas: string[];
  /** Texto para el equipo que acaba antes que los demás. */
  ayudad: string;
}

export interface FaseVotacion extends FaseBase {
  tipo: "votacion";
  votacion: Votacion;
}

export interface FaseFinal extends FaseBase {
  tipo: "final";
}

export type Fase = FaseNarrativa | FasePruebas | FaseVotacion | FaseFinal;

export interface Guion {
  titulo: string;
  voces: Record<VozId, Voz>;
  puestos: Puesto[];
  herramientas: Herramienta[];
  pruebas: Prueba[];
  fases: Fase[];
}

// ---------- Estado ----------

export interface Mensaje {
  id: number;
  en: number;
  voz: VozId;
  texto: string;
  /** null = todos. */
  para: PuestoId[] | null;
}

export interface EstadoPrueba {
  inicio: number | null;
  resuelta: boolean;
  resueltaEn: number | null;
  /** Cuántas pistas se han enviado ya. */
  pistas: number;
  /** Si tiene pulsación: la respuesta ya es correcta y falta pulsar. */
  pulsacionAbierta: boolean;
  pulsaciones: Record<PuestoId, number>;
  pulsacionFallida: boolean;
  intentos: { puesto: PuestoId; respuesta: string; en: number; ok: boolean }[];
}

export interface EstadoVotacion {
  ronda: number;
  votos: Record<PuestoId, string>;
  /** Resultado de la última ronda cerrada. */
  ultimo: { ganador: string | null; recuento: Record<string, number>; texto: string } | null;
}

export interface InventarioItem {
  herramienta: HerramientaId;
  custodio: PuestoId | null;
  en: number;
}

export interface Estado {
  version: 1;
  id: string;
  creada: number;
  /** -1 = sala de espera. */
  fase: number;
  faseInicio: number | null;
  cuentaFin: number | null;
  tokens: Record<string, PuestoId>;
  listos: PuestoId[];
  pruebas: Record<string, EstadoPrueba>;
  votacion: EstadoVotacion;
  inventario: InventarioItem[];
  abiertos: string[];
  mensajes: Mensaje[];
  sigMensaje: number;
  pistasAuto: boolean;
}

// ---------- Acciones ----------

export type AccionJugador =
  | { t: "listo" }
  | { t: "responder"; prueba: string; respuesta: string }
  | { t: "usar"; herramienta: HerramientaId; documento: string }
  | { t: "votar"; candidato: string }
  | { t: "pulsar"; prueba: string };

export type AccionGM =
  | { t: "iniciar" }
  | { t: "avanzar" }
  | { t: "irAFase"; fase: number }
  | { t: "resolverPrueba"; prueba: string }
  | { t: "pista"; prueba: string }
  | { t: "mensaje"; voz: VozId; texto: string; para: PuestoId[] | null }
  | { t: "darHerramienta"; herramienta: HerramientaId; custodio: PuestoId | null }
  | { t: "quitarHerramienta"; herramienta: HerramientaId }
  | { t: "cerrarVotacion" }
  | { t: "forzarVoto"; candidato: string }
  | { t: "ampliarCuenta"; segundos: number }
  | { t: "pistasAuto"; activas: boolean }
  | { t: "reiniciarPuesto"; puesto: PuestoId }
  | { t: "reiniciarPartida" };

/** Respuesta directa al jugador que hizo la acción. */
export interface Aviso {
  ok: boolean;
  texto: string;
  voz?: VozId;
}
