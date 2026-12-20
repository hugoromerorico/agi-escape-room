// Vistas filtradas que se mandan a cada móvil y al panel.
// La vista de jugador nunca incluye soluciones, pistas futuras ni textos de fases futuras.

import { equipoDe, faseActual, nombreHerramienta, nombrePuesto, prueba } from "./partida";
import type { Documento, Estado, Guion, PuestoId, Texto, Voz } from "./tipos";

export interface DocumentoVista {
  id: string;
  titulo: string;
  cuerpo?: string;
  letraPequena?: string;
  traduccion?: string;
  morse?: string;
  cerrado?: { texto: string };
}

export interface VistaJugador {
  t: "estado";
  ahora: number;
  titulo: string;
  puesto: {
    id: PuestoId;
    nombre: string;
    personaje: string;
    titulo: string;
    descripcion: string;
    habilidades: { nombre: string; texto: string }[];
    documentos: DocumentoVista[];
  };
  voces: Record<string, Voz>;
  fase: null | {
    id: string;
    tipo: string;
    titulo: string;
    tono: string;
    inicio: number | null;
    cuentaFin: number | null;
    textos: Texto[];
    boton?: string;
    listo: boolean;
    listos: number;
    total: number;
    ayudad?: string;
  };
  pruebas: {
    id: string;
    titulo: string;
    historia: string;
    miEquipo: boolean;
    equipo: string[];
    resuelta: boolean;
    documentos: DocumentoVista[];
    pulsacion?: {
      abierta: boolean;
      instruccion: string;
      boton: string;
      herramienta?: string;
      yo: boolean;
      pulsados: number;
      total: number;
      fallida: string | null;
    };
  }[];
  archivo: { titulo: string; documentos: DocumentoVista[] }[];
  votacion: null | {
    pregunta: string;
    ronda: number;
    candidatos: { id: string; nombre: string }[];
    miVoto: string | null;
    votados: number;
    total: number;
    ultimo: { texto: string; recuento: { nombre: string; votos: number }[] } | null;
  };
  inventario: { id: string; nombre: string; custodio: string }[];
  totalHerramientas: number;
  mensajes: { id: number; en: number; voz: string; texto: string }[];
}

function docVista(d: Documento, estado: Estado, guion: Guion): DocumentoVista {
  if (d.requiere && !estado.abiertos.includes(d.id)) {
    return { id: d.id, titulo: d.titulo, cerrado: { texto: d.cerrado ?? `Cerrado. Hace falta: ${nombreHerramienta(guion, d.requiere).toLowerCase()}.` } };
  }
  const v: DocumentoVista = { id: d.id, titulo: d.titulo, cuerpo: d.cuerpo };
  if (d.letraPequena) v.letraPequena = d.letraPequena;
  if (d.traduccion) v.traduccion = d.traduccion;
  if (d.morse) v.morse = d.morse;
  return v;
}

export function vistaJugador(estado: Estado, guion: Guion, puestoId: PuestoId, ahora: number): VistaJugador {
  const puesto = guion.puestos.find((p) => p.id === puestoId);
  if (!puesto) throw new Error(`Puesto desconocido: ${puestoId}`);
  const fase = faseActual(estado, guion);
  const total = guion.puestos.length;
  const vocesUsadas = new Set<string>(["sistema"]);

  const textos: Texto[] = fase ? [...fase.textos, ...(fase.textosPorPuesto?.[puestoId] ?? [])] : [];
  textos.forEach((t) => vocesUsadas.add(t.voz));

  const pruebasVista: VistaJugador["pruebas"] = [];
  let ayudad: string | undefined;
  if (fase?.tipo === "pruebas") {
    for (const id of fase.pruebas) {
      const p = prueba(guion, id);
      const ep = estado.pruebas[id];
      const equipo = equipoDe(guion, p);
      const miEquipo = equipo.includes(puestoId);
      const item: VistaJugador["pruebas"][number] = {
        id,
        titulo: p.titulo,
        historia: p.historia,
        miEquipo,
        equipo: equipo.map((x) => nombrePuesto(guion, x)),
        resuelta: ep.resuelta,
        documentos: (p.documentos[puestoId] ?? []).map((d) => docVista(d, estado, guion)),
      };
      if (p.pulsacion && ep.pulsacionAbierta && miEquipo) {
        item.pulsacion = {
          abierta: true,
          instruccion: p.pulsacion.instruccion,
          boton: p.pulsacion.boton,
          herramienta: p.pulsacion.herramienta ? nombreHerramienta(guion, p.pulsacion.herramienta) : undefined,
          yo: ep.pulsaciones[puestoId] !== undefined,
          pulsados: Object.keys(ep.pulsaciones).length,
          total: equipo.length,
          fallida: ep.pulsacionFallida ? p.pulsacion.reintento : null,
        };
      }
      vocesUsadas.add(p.voz);
      if (miEquipo && ep.resuelta) ayudad = fase.ayudad;
      pruebasVista.push(item);
    }
    if (pruebasVista.every((p) => p.resuelta)) ayudad = undefined;
  }

  // Documentos de pruebas ya resueltas en las que participó, para releer.
  const archivo: VistaJugador["archivo"] = [];
  for (let i = 0; i < estado.fase; i++) {
    const f = guion.fases[i];
    if (f.tipo !== "pruebas") continue;
    for (const id of f.pruebas) {
      const docs = prueba(guion, id).documentos[puestoId];
      if (docs?.length) archivo.push({ titulo: prueba(guion, id).titulo, documentos: docs.map((d) => docVista(d, estado, guion)) });
    }
  }

  let votacion: VistaJugador["votacion"] = null;
  if (fase?.tipo === "votacion") {
    const v = fase.votacion;
    const nombre = (id: string | null) => v.candidatos.find((c) => c.id === id)?.nombre ?? "";
    votacion = {
      pregunta: v.pregunta,
      ronda: estado.votacion.ronda,
      candidatos: v.candidatos.map((c) => ({ id: c.id, nombre: c.nombre })),
      miVoto: estado.votacion.votos[puestoId] ?? null,
      votados: Object.keys(estado.votacion.votos).length,
      total,
      ultimo: estado.votacion.ultimo
        ? {
            texto: estado.votacion.ultimo.texto,
            recuento: Object.entries(estado.votacion.ultimo.recuento)
              .map(([id, votos]) => ({ nombre: nombre(id), votos }))
              .sort((a, b) => b.votos - a.votos),
          }
        : null,
    };
  }

  const mensajes = estado.mensajes
    .filter((m) => m.para === null || m.para.includes(puestoId))
    .slice(-40)
    .map((m) => ({ id: m.id, en: m.en, voz: m.voz, texto: m.texto }));
  mensajes.forEach((m) => vocesUsadas.add(m.voz));

  const voces: Record<string, Voz> = {};
  for (const v of vocesUsadas) if (guion.voces[v]) voces[v] = guion.voces[v];

  return {
    t: "estado",
    ahora,
    titulo: guion.titulo,
    puesto: {
      id: puesto.id,
      nombre: puesto.nombre,
      personaje: puesto.ficha.personaje,
      titulo: puesto.ficha.titulo,
      descripcion: puesto.ficha.descripcion,
      habilidades: puesto.ficha.habilidades,
      documentos: puesto.ficha.documentos.map((d) => docVista(d, estado, guion)),
    },
    voces,
    fase: fase
      ? {
          id: fase.id,
          tipo: fase.tipo,
          titulo: fase.titulo,
          tono: fase.tono ?? "normal",
          inicio: estado.faseInicio,
          cuentaFin: estado.cuentaFin,
          textos,
          boton: fase.tipo === "narrativa" ? fase.boton : undefined,
          listo: estado.listos.includes(puestoId),
          listos: estado.listos.length,
          total,
          ayudad,
        }
      : null,
    pruebas: pruebasVista,
    archivo,
    votacion,
    inventario: estado.inventario.map((i) => ({
      id: i.herramienta,
      nombre: nombreHerramienta(guion, i.herramienta),
      custodio: nombrePuesto(guion, i.custodio),
    })),
    totalHerramientas: guion.herramientas.length,
    mensajes,
  };
}

export interface VistaGM {
  t: "gm";
  ahora: number;
  estado: Estado;
  conectados: Record<PuestoId, number>;
  guion: {
    titulo: string;
    voces: Record<string, Voz>;
    puestos: { id: PuestoId; nombre: string }[];
    herramientas: { id: string; nombre: string }[];
    fases: { id: string; titulo: string; tipo: string; pruebas: string[] }[];
    pruebas: {
      id: string;
      titulo: string;
      equipo: PuestoId[];
      soluciones: string[];
      pistas: { minuto: number; texto: string }[];
      pulsacion: boolean;
    }[];
    candidatos: { id: string; nombre: string }[];
  };
}

export function vistaGM(estado: Estado, guion: Guion, ahora: number, conectados: Record<PuestoId, number>): VistaGM {
  const votacion = guion.fases.find((f) => f.tipo === "votacion");
  return {
    t: "gm",
    ahora,
    estado,
    conectados,
    guion: {
      titulo: guion.titulo,
      voces: guion.voces,
      puestos: guion.puestos.map((p) => ({ id: p.id, nombre: p.nombre })),
      herramientas: guion.herramientas.map((h) => ({ id: h.id, nombre: h.nombre })),
      fases: guion.fases.map((f) => ({ id: f.id, titulo: f.titulo, tipo: f.tipo, pruebas: f.tipo === "pruebas" ? f.pruebas : [] })),
      pruebas: guion.pruebas.map((p) => ({
        id: p.id,
        titulo: p.titulo,
        equipo: equipoDe(guion, p),
        soluciones: p.soluciones,
        pistas: p.pistas,
        pulsacion: !!p.pulsacion,
      })),
      candidatos: votacion?.tipo === "votacion" ? votacion.votacion.candidatos.map((c) => ({ id: c.id, nombre: c.nombre })) : [],
    },
  };
}
