import { beforeEach, describe, expect, it } from "vitest";
import { guion } from "../content/desconexion";
import { accionGM, accionJugador, crearEstado, normalizar, siguienteAlarma, tick } from "../src/motor/partida";
import type { Estado } from "../src/motor/tipos";
import { vistaGM, vistaJugador } from "../src/motor/vistas";

const PUESTOS = guion.puestos.map((p) => p.id);
const T0 = 1_000_000;
let e: Estado;
let t: number;

const fase = () => guion.fases[e.fase]?.id;
const jugar = (puesto: string, a: Parameters<typeof accionJugador>[3]) => accionJugador(e, guion, puesto, a, t);
const gm = (a: Parameters<typeof accionGM>[2]) => accionGM(e, guion, a, t);
const todosListos = () => PUESTOS.forEach((p) => jugar(p, { t: "listo" }));
const votarTodos = (candidato: string) => PUESTOS.forEach((p) => jugar(p, { t: "votar", candidato }));

function llegarA(id: string) {
  gm({ t: "iniciar" });
  const pasos: Record<string, () => void> = {
    prologo: todosListos,
    acto1: () => {
      jugar("carmen", { t: "responder", prueba: "p1", respuesta: "marea" });
      jugar("kike", { t: "responder", prueba: "p2", respuesta: "708 faro" });
    },
    interludio1: todosListos,
    acto2: () => {
      jugar("kike", { t: "responder", prueba: "p3", respuesta: "17" });
      jugar("elba", { t: "responder", prueba: "p4", respuesta: "muda" });
    },
    interludio2: todosListos,
    votacion: () => votarTodos("kike"),
    giro: todosListos,
  };
  while (fase() !== id) {
    const paso = pasos[fase()!];
    if (!paso) throw new Error(`No sé avanzar desde ${fase()}`);
    paso();
  }
}

beforeEach(() => {
  t = T0;
  const tokens = Object.fromEntries(PUESTOS.map((p, i) => [`tok${i}`, p]));
  e = crearEstado(guion, "prueba", T0, tokens);
});

describe("normalizar", () => {
  it("quita mayúsculas, tildes, espacios y signos", () => {
    expect(normalizar("  Máréa! ")).toBe("marea");
    expect(normalizar("708 FARO")).toBe("708faro");
    expect(normalizar("Isla Muda")).toBe("islamuda");
  });
});

describe("guion", () => {
  it("reparte las 15 herramientas sin repetir: 14 en pruebas y la anilla al final", () => {
    const ganadas = guion.pruebas.flatMap((p) => p.recompensas.map((r) => r.herramienta));
    const alFinal = guion.fases.flatMap((f) => f.alEntrar?.herramientas ?? []);
    const todas = [...ganadas, ...alFinal];
    expect(new Set(todas).size).toBe(todas.length);
    expect(todas.sort()).toEqual(guion.herramientas.map((h) => h.id).sort());
    expect(ganadas).toHaveLength(14);
    expect(alFinal).toEqual(["anilla"]);
  });

  it("cada puesto custodia 1 o 2 herramientas", () => {
    for (const p of PUESTOS) {
      const n = guion.pruebas.flatMap((x) => x.recompensas).filter((r) => r.custodio === p).length;
      expect(n, p).toBeGreaterThanOrEqual(1);
      expect(n, p).toBeLessThanOrEqual(2);
    }
  });

  it("los identificadores de documentos son únicos y los equipos existen", () => {
    const ids = [
      ...guion.puestos.flatMap((p) => p.ficha.documentos.map((d) => d.id)),
      ...guion.pruebas.flatMap((p) => Object.values(p.documentos).flat().map((d) => d.id)),
    ];
    expect(new Set(ids).size).toBe(ids.length);
    for (const p of guion.pruebas) {
      for (const x of [...p.equipo, ...Object.keys(p.documentos)]) expect(PUESTOS).toContain(x);
    }
  });

  it("cada puesto juega una prueba por acto", () => {
    for (const f of guion.fases) {
      if (f.tipo !== "pruebas" || f.pruebas.length < 2) continue;
      const equipos = f.pruebas.flatMap((id) => guion.pruebas.find((p) => p.id === id)!.equipo);
      expect(equipos.sort()).toEqual([...PUESTOS].sort());
    }
  });

  it("las llaves del kit se ganan antes de necesitarse", () => {
    const orden = guion.fases.flatMap((f) => (f.tipo === "pruebas" ? f.pruebas : []));
    for (const p of guion.pruebas) {
      for (const d of Object.values(p.documentos).flat()) {
        if (!d.requiere) continue;
        const dondeSeGana = guion.pruebas.find((x) => x.recompensas.some((r) => r.herramienta === d.requiere))!;
        expect(orden.indexOf(dondeSeGana.id)).toBeLessThan(orden.indexOf(p.id));
      }
    }
  });
});

describe("fases", () => {
  it("empieza en la sala de espera y el GM la arranca", () => {
    expect(e.fase).toBe(-1);
    gm({ t: "iniciar" });
    expect(fase()).toBe("prologo");
  });

  it("una fase narrativa avanza cuando todos están listos", () => {
    gm({ t: "iniciar" });
    PUESTOS.slice(1).forEach((p) => jugar(p, { t: "listo" }));
    expect(fase()).toBe("prologo");
    jugar(PUESTOS[0], { t: "listo" });
    expect(fase()).toBe("acto1");
  });

  it("recorre la partida completa hasta el final con el kit completo", () => {
    llegarA("apagon");
    jugar("belen-alexander", { t: "responder", prueba: "p5", respuesta: "Marcos" });
    PUESTOS.forEach((p) => jugar(p, { t: "pulsar", prueba: "p5" }));
    expect(fase()).toBe("final");
    expect(e.inventario).toHaveLength(15);
  });
});

describe("respuestas", () => {
  beforeEach(() => llegarA("acto1"));

  it("solo el equipo puede responder su prueba", () => {
    const aviso = jugar("kike", { t: "responder", prueba: "p1", respuesta: "marea" });
    expect(aviso?.ok).toBe(false);
    expect(e.pruebas.p1.resuelta).toBe(false);
  });

  it("las respuestas trampa tienen su propio texto", () => {
    expect(jugar("carmen", { t: "responder", prueba: "p1", respuesta: "MAPA" })?.texto).toBe("Ese congelador está vacío.");
    expect(jugar("carmen", { t: "responder", prueba: "p1", respuesta: "mentira" })?.texto).toContain("palabra tan fea");
    expect(jugar("carmen", { t: "responder", prueba: "p1", respuesta: "patata" })?.ok).toBe(false);
    expect(e.pruebas.p1.intentos).toHaveLength(3);
  });

  it("acepta variantes de la solución y reparte herramientas", () => {
    expect(jugar("guille", { t: "responder", prueba: "p2", respuesta: "Faro 708" })?.ok).toBe(true);
    expect(e.pruebas.p2.resuelta).toBe(true);
    expect(e.inventario.map((i) => i.herramienta)).toEqual(["gancho", "hoja-grande", "sacacorchos", "destornillador-6"]);
    expect(fase()).toBe("acto1");
  });

  it("el equipo que acaba antes ve el aviso de ayudar", () => {
    jugar("guille", { t: "responder", prueba: "p2", respuesta: "708faro" });
    expect(vistaJugador(e, guion, "guille", t).fase?.ayudad).toContain("ayudarles");
    expect(vistaJugador(e, guion, "carmen", t).fase?.ayudad).toBeUndefined();
  });
});

describe("llaves del kit", () => {
  it("el panel AIS se abre con el destornillador de 6 mm", () => {
    llegarA("acto2");
    const cerrado = () => vistaJugador(e, guion, "kike", t).pruebas.find((p) => p.id === "p3")!.documentos[0];
    expect(cerrado().cerrado).toBeDefined();
    expect(cerrado().cuerpo).toBeUndefined();
    expect(jugar("kike", { t: "usar", herramienta: "tijeras", documento: "p3-ais" })?.ok).toBe(false);
    expect(jugar("kike", { t: "usar", herramienta: "pelacables", documento: "p3-ais" })?.texto).toContain("no está en el kit");
    expect(jugar("kike", { t: "usar", herramienta: "destornillador-6", documento: "p3-ais" })?.ok).toBe(true);
    expect(cerrado().cuerpo).toContain("Stormvogel");
  });

  it("no se puede abrir el documento de otro puesto", () => {
    llegarA("acto2");
    expect(jugar("elba", { t: "usar", herramienta: "destornillador-6", documento: "p3-ais" })?.ok).toBe(false);
    expect(e.abiertos).not.toContain("p3-ais");
  });
});

describe("pistas", () => {
  beforeEach(() => llegarA("acto1"));

  it("llegan solas a los minutos marcados y solo al equipo", () => {
    expect(siguienteAlarma(e, guion)).toBe(t + 3 * 60_000);
    t += 3 * 60_000;
    expect(tick(e, guion, t)).toBe(true);
    expect(e.pruebas.p1.pistas).toBe(1);
    expect(e.pruebas.p2.pistas).toBe(1);
    const p1 = e.mensajes.find((m) => m.texto.startsWith("Cada uno tiene una pieza"))!;
    expect(p1.para).toEqual(guion.pruebas[0].equipo);
    expect(vistaJugador(e, guion, "kike", t).mensajes.some((m) => m.id === p1.id)).toBe(false);
  });

  it("el GM puede adelantar una pista y no se repite", () => {
    gm({ t: "pista", prueba: "p1" });
    expect(e.pruebas.p1.pistas).toBe(1);
    t += 3 * 60_000;
    tick(e, guion, t);
    expect(e.pruebas.p1.pistas).toBe(1);
    t += 2 * 60_000;
    tick(e, guion, t);
    expect(e.pruebas.p1.pistas).toBe(2);
  });

  it("se pueden desactivar las automáticas", () => {
    gm({ t: "pistasAuto", activas: false });
    t += 10 * 60_000;
    tick(e, guion, t);
    expect(e.pruebas.p1.pistas).toBe(0);
    expect(siguienteAlarma(e, guion)).toBeNull();
  });
});

describe("votación", () => {
  beforeEach(() => llegarA("votacion"));

  it("no muestra resultado hasta que votan todos", () => {
    PUESTOS.slice(1).forEach((p) => jugar(p, { t: "votar", candidato: "kike" }));
    expect(fase()).toBe("votacion");
    expect(vistaJugador(e, guion, "kike", t).votacion?.votados).toBe(7);
    jugar(PUESTOS[0], { t: "votar", candidato: "kike" });
    expect(fase()).toBe("giro");
  });

  it("si gana otra persona, VERA responde y se vota otra vez", () => {
    votarTodos("guille");
    expect(fase()).toBe("votacion");
    expect(e.votacion.ronda).toBe(2);
    expect(e.votacion.ultimo?.texto).toContain("babor");
    expect(e.votacion.votos).toEqual({});
  });

  it("sin mayoría de 5 se repite", () => {
    PUESTOS.forEach((p, i) => jugar(p, { t: "votar", candidato: i < 4 ? "kike" : "marcos" }));
    expect(fase()).toBe("votacion");
    expect(e.votacion.ultimo?.texto).toContain("No os ponéis de acuerdo");
  });

  it("basta mayoría de 5 aunque no sea unánime", () => {
    PUESTOS.forEach((p, i) => jugar(p, { t: "votar", candidato: i < 5 ? "kike" : "guille" }));
    expect(fase()).toBe("giro");
  });

  it("se puede cambiar el voto antes de que voten todos", () => {
    jugar("kike", { t: "votar", candidato: "guille" });
    jugar("kike", { t: "votar", candidato: "adriana" });
    expect(e.votacion.votos.kike).toBe("adriana");
  });

  it("el GM puede forzar el giro", () => {
    gm({ t: "forzarVoto", candidato: "kike" });
    expect(fase()).toBe("giro");
  });

  it("el giro avanza solo al apagón y arranca la cuenta atrás", () => {
    votarTodos("kike");
    expect(vistaJugador(e, guion, "kike", t).fase?.textos.some((x) => x.texto === "OBJETIVO LOCALIZADO")).toBe(true);
    expect(vistaJugador(e, guion, "carmen", t).fase?.textos.some((x) => x.texto === "OBJETIVO LOCALIZADO")).toBe(false);
    t += 25_000;
    tick(e, guion, t);
    expect(fase()).toBe("apagon");
    expect(e.cuentaFin).toBe(t + 180_000);
    gm({ t: "ampliarCuenta", segundos: 60 });
    expect(e.cuentaFin).toBe(t + 240_000);
  });
});

describe("apagón", () => {
  beforeEach(() => llegarA("apagon"));

  it("MARCOS abre la pulsación; hay que pulsar los 8 en 5 segundos", () => {
    expect(jugar("kike", { t: "pulsar", prueba: "p5" })?.ok).toBe(false);
    expect(jugar("guille", { t: "responder", prueba: "p5", respuesta: "kike" })?.texto).toContain("Buscad otro");
    expect(jugar("guille", { t: "responder", prueba: "p5", respuesta: "marcos" })?.texto).toContain("a la vez");
    PUESTOS.slice(0, 7).forEach((p) => jugar(p, { t: "pulsar", prueba: "p5" }));
    t += 5_000;
    expect(tick(e, guion, t)).toBe(true);
    expect(e.pruebas.p5.pulsacionFallida).toBe(true);
    expect(vistaJugador(e, guion, "kike", t).pruebas[0].pulsacion?.fallida).toBe("Otra vez. Juntos.");
    jugar(PUESTOS[7], { t: "pulsar", prueba: "p5" });
    expect(fase()).toBe("apagon");
    t += 1_000;
    PUESTOS.slice(0, 7).forEach((p) => jugar(p, { t: "pulsar", prueba: "p5" }));
    expect(fase()).toBe("final");
    expect(e.inventario.some((i) => i.herramienta === "anilla")).toBe(true);
  });
});

describe("game master", () => {
  it("resolver una prueba a mano da sus herramientas y avanza si era la última", () => {
    llegarA("acto1");
    gm({ t: "resolverPrueba", prueba: "p1" });
    gm({ t: "resolverPrueba", prueba: "p2" });
    expect(fase()).toBe("interludio1");
    expect(e.inventario).toHaveLength(8);
  });

  it("ir a una fase y lanzar el final", () => {
    gm({ t: "irAFase", fase: guion.fases.findIndex((f) => f.id === "final") });
    expect(fase()).toBe("final");
    expect(e.inventario.map((i) => i.herramienta)).toEqual(["anilla"]);
  });

  it("dar y quitar herramientas", () => {
    gm({ t: "darHerramienta", herramienta: "tijeras", custodio: "elba" });
    gm({ t: "darHerramienta", herramienta: "tijeras", custodio: "elba" });
    expect(e.inventario).toHaveLength(1);
    gm({ t: "quitarHerramienta", herramienta: "tijeras" });
    expect(e.inventario).toHaveLength(0);
  });

  it("mensaje a un puesto concreto", () => {
    gm({ t: "mensaje", voz: "vera", texto: "Hola Kike", para: ["kike"] });
    expect(vistaJugador(e, guion, "kike", t).mensajes.at(-1)?.texto).toBe("Hola Kike");
    expect(vistaJugador(e, guion, "elba", t).mensajes).toHaveLength(0);
  });

  it("reiniciar la partida conserva enlaces y vuelve a la sala de espera", () => {
    llegarA("acto2");
    const tokens = { ...e.tokens };
    gm({ t: "reiniciarPartida" });
    expect(e.fase).toBe(-1);
    expect(e.inventario).toHaveLength(0);
    expect(e.tokens).toEqual(tokens);
  });

  it("la vista del GM incluye soluciones y enlaces", () => {
    const v = vistaGM(e, guion, t, {});
    expect(v.guion.pruebas[0].soluciones).toContain("MAREA");
    expect(Object.keys(v.estado.tokens)).toHaveLength(8);
  });
});

describe("nada se revela antes de tiempo", () => {
  const SECRETOS = ["MAREA", "708 FARO", "MARCOS", "Soy OMNIA", "OBJETIVO LOCALIZADO", "farero", "navegante", "Pensadlo mejor", "OMNIA desconectada"];

  function vistasJSON() {
    return PUESTOS.map((p) => JSON.stringify(vistaJugador(e, guion, p, t))).join("\n");
  }

  it("ninguna vista de jugador incluye soluciones ni textos futuros durante los actos 1 y 2", () => {
    for (const parada of ["prologo", "acto1", "interludio1", "acto2"]) {
      e = crearEstado(guion, "x", T0, Object.fromEntries(PUESTOS.map((p, i) => [`tok${i}`, p])));
      llegarA(parada);
      const json = vistasJSON();
      for (const s of SECRETOS) expect(json, `${parada}: ${s}`).not.toContain(s);
    }
  });

  it("la palabra navegante aparece solo al final del acto 2", () => {
    llegarA("interludio2");
    expect(vistasJSON()).toContain("navegante");
    expect(vistasJSON()).not.toContain("Soy OMNIA");
  });

  it("la vista del jugador no lleva tokens ni soluciones", () => {
    llegarA("acto1");
    const json = JSON.stringify(vistaJugador(e, guion, "kike", t));
    expect(json).not.toContain("tok0");
    expect(json).not.toContain("soluciones");
    expect(json).not.toContain("trampas");
  });
});
