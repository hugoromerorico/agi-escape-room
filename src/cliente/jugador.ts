// Web móvil de cada puesto. Solo pinta la vista que manda el servidor.

import type { DocumentoVista, VistaJugador } from "../motor/vistas";
import { BASE } from "../base";
import { conectar, el, hora, mmss, type Conexion } from "./comun";

type Pestana = "ahora" | "ficha" | "kit" | "mensajes";

const [, , idPartida, puestoElegido] = location.pathname.slice(BASE.length).split("/");
const raiz = document.getElementById("app")!;

let vista: VistaJugador | null = null;
let pestana: Pestana = "ahora";
let conectado = false;
let ultimoMensajeVisto = Number(localStorage.getItem(`visto:${idPartida}`) ?? 0);
let ultimoMensajeAvisado = ultimoMensajeVisto;
const traducciones = new Set<string>();
let aviso: { ok: boolean; texto: string; voz?: string } | null = null;
let avisoTimer: number | undefined;

let conexion: Conexion;

function jugar() {
  conexion = conectar(
  `${BASE}/api/partidas/${idPartida}/ws?puesto=${encodeURIComponent(puestoElegido)}`,
  (datos) => {
    if (datos.t === "estado") {
      const nuevos = datos.mensajes.filter((m: { id: number }) => m.id > ultimoMensajeAvisado);
      vista = datos;
      if (nuevos.length) {
        ultimoMensajeAvisado = Math.max(...nuevos.map((m: { id: number }) => m.id));
        const ultimo = nuevos[nuevos.length - 1];
        mostrarAviso({ ok: true, texto: ultimo.texto, voz: ultimo.voz });
        navigator.vibrate?.(120);
      }
      pintar();
    } else if (datos.t === "aviso") {
      mostrarAviso(datos);
    } else if (datos.t === "recargar") {
      location.reload();
    }
  },
  (c) => {
    conectado = c;
    pintarCabecera();
  },
);
}

function enviar(datos: unknown) {
  if (!conexion.enviar(datos)) mostrarAviso({ ok: false, texto: "Sin conexión. Reintentando…" });
}

function mostrarAviso(a: typeof aviso) {
  aviso = a;
  clearTimeout(avisoTimer);
  avisoTimer = window.setTimeout(() => {
    aviso = null;
    pintarAviso();
  }, 7000);
  pintarAviso();
}

// ---------- Pintado ----------

function voz(id: string) {
  return vista?.voces[id] ?? { nombre: id, color: "#888" };
}

function bocadillo(vozId: string, texto: string, pie?: string) {
  const v = voz(vozId);
  return el(
    "div",
    { class: "bocadillo", style: `--voz:${v.color};${v.fondo ? `background:${v.fondo}` : ""}` },
    el("div", { class: "bocadillo-voz" }, v.nombre),
    el("div", { class: "texto" }, texto),
    v.firma ? el("div", { class: "firma" }, `— ${v.firma}`) : null,
    pie ? el("div", { class: "pie" }, pie) : null,
  );
}

function documento(d: DocumentoVista) {
  if (d.cerrado) {
    const opciones = (vista?.inventario ?? []).map((i) => el("option", { value: i.id }, i.nombre));
    const select = el("select", { "data-clave": `usar-${d.id}` }, el("option", { value: "" }, "Elige una herramienta del kit"), opciones) as HTMLSelectElement;
    return el(
      "article",
      { class: "doc cerrado" },
      el("h3", {}, "🔒 ", d.titulo),
      el("p", {}, d.cerrado.texto),
      el(
        "div",
        { class: "fila" },
        select,
        el("button", {
          onclick: () => select.value && enviar({ t: "usar", herramienta: select.value, documento: d.id }),
        }, "Usar"),
      ),
    );
  }
  const traducida = traducciones.has(d.id);
  return el(
    "article",
    { class: "doc" },
    el("h3", {}, d.titulo),
    el("div", { class: "texto" }, d.cuerpo ?? ""),
    d.letraPequena ? el("div", { class: "letra-pequena" }, d.letraPequena) : null,
    d.traduccion
      ? el(
          "div",
          { class: "traduccion" },
          el("button", {
            class: "secundario",
            onclick: () => {
              traducida ? traducciones.delete(d.id) : traducciones.add(d.id);
              pintar();
            },
          }, traducida ? "Ocultar traducción" : "Traducción automática de VERA"),
          traducida ? bocadillo("vera", d.traduccion) : null,
        )
      : null,
    d.morse ? morse(d.morse) : null,
  );
}

/** Emite un mensaje Morse con parpadeo y vibración. */
function morse(codigo: string) {
  const luz = el("div", { class: "luz" });
  const boton = el("button", { class: "secundario" }, "▶ Ver la alarma") as HTMLButtonElement;
  boton.onclick = async () => {
    boton.disabled = true;
    const punto = 250;
    const patron: number[] = [];
    for (const c of codigo) {
      if (c === "·" || c === ".") patron.push(punto, punto);
      else if (c === "-" || c === "—") patron.push(punto * 3, punto);
      else if (c === " ") patron.push(0, punto * 3);
    }
    navigator.vibrate?.(patron);
    for (let i = 0; i < patron.length; i += 2) {
      if (patron[i]) luz.classList.add("encendida");
      await new Promise((r) => setTimeout(r, patron[i]));
      luz.classList.remove("encendida");
      await new Promise((r) => setTimeout(r, patron[i + 1]));
    }
    boton.disabled = false;
  };
  return el("div", { class: "morse" }, luz, boton);
}

function formularioRespuesta(idPrueba: string) {
  const input = el("input", {
    type: "text",
    placeholder: "Respuesta",
    autocomplete: "off",
    autocapitalize: "characters",
    "data-clave": `resp-${idPrueba}`,
  }) as HTMLInputElement;
  return el(
    "form",
    {
      class: "fila respuesta",
      onsubmit: (ev: Event) => {
        ev.preventDefault();
        if (!input.value.trim()) return;
        enviar({ t: "responder", prueba: idPrueba, respuesta: input.value });
        input.value = "";
      },
    },
    input,
    el("button", { type: "submit" }, "Enviar"),
  );
}

function pintarAhora(): HTMLElement {
  const v = vista!;
  const c = el("div", { class: "ahora" });
  if (!v.fase) {
    c.append(
      el("div", { class: "espera" }, el("div", { class: "pulso" }), el("p", {}, "Esperando a que empiece la partida…"), el("p", { class: "tenue" }, "Mientras tanto, lee tu ficha.")),
    );
    return c;
  }
  const f = v.fase;
  c.append(el("h2", { class: "fase" }, f.titulo));
  for (const t of f.textos) c.append(bocadillo(t.voz, t.texto));

  if (f.tipo === "narrativa" && f.boton) {
    c.append(
      f.listo
        ? el("p", { class: "tenue centro" }, `Esperando a los demás (${f.listos}/${f.total})`)
        : el("button", { class: "principal", onclick: () => enviar({ t: "listo" }) }, f.boton),
    );
  }

  if (f.ayudad) c.append(el("div", { class: "nota" }, f.ayudad));

  for (const p of v.pruebas) {
    if (!p.miEquipo) {
      c.append(
        el("div", { class: "prueba ajena" }, el("strong", {}, p.titulo), " · ", p.equipo.join(", "), p.resuelta ? " · ✓ resuelta" : ""),
      );
      continue;
    }
    const bloque = el(
      "section",
      { class: `prueba ${p.resuelta ? "resuelta" : ""}` },
      el("h3", {}, p.titulo, p.resuelta ? " ✓" : ""),
      el("p", { class: "tenue" }, "Equipo: ", p.equipo.join(", ")),
      el("p", {}, p.historia),
      p.documentos.map(documento),
    );
    if (p.pulsacion) {
      const pu = p.pulsacion;
      bloque.append(
        el(
          "div",
          { class: "pulsacion" },
          el("p", {}, pu.instruccion),
          pu.herramienta ? el("p", { class: "tenue" }, `Herramienta: ${pu.herramienta}`) : null,
          el("button", { class: `cortar ${pu.yo ? "pulsado" : ""}`, onclick: () => enviar({ t: "pulsar", prueba: p.id }) }, pu.boton),
          el("p", { class: "centro" }, `${pu.pulsados}/${pu.total}`),
          pu.fallida ? el("p", { class: "centro alerta" }, pu.fallida) : null,
        ),
      );
    } else if (!p.resuelta) {
      bloque.append(formularioRespuesta(p.id));
    }
    c.append(bloque);
  }

  if (v.votacion) {
    const vo = v.votacion;
    const bloque = el("section", { class: "votacion" }, el("h3", {}, vo.pregunta), vo.ronda > 1 ? el("p", { class: "tenue" }, `Ronda ${vo.ronda}`) : null);
    if (vo.ultimo) bloque.append(bocadillo("vera", vo.ultimo.texto, vo.ultimo.recuento.map((r) => `${r.nombre} ${r.votos}`).join(" · ")));
    bloque.append(
      el(
        "div",
        { class: "candidatos" },
        vo.candidatos.map((cand) =>
          el("button", { class: `candidato ${vo.miVoto === cand.id ? "elegido" : ""}`, onclick: () => enviar({ t: "votar", candidato: cand.id }) }, cand.nombre),
        ),
      ),
      el("p", { class: "centro tenue" }, `Han votado ${vo.votados} de ${vo.total}. ${vo.miVoto ? "Puedes cambiar tu voto hasta que voten todos." : ""}`),
    );
    c.append(bloque);
  }

  if (f.tipo === "final") c.append(pintarKit());
  return c;
}

function pintarFicha(): HTMLElement {
  const p = vista!.puesto;
  return el(
    "div",
    { class: "ficha" },
    el("h2", {}, p.personaje),
    el("p", { class: "tenue" }, `${p.nombre} · ${p.titulo}`),
    el("p", {}, p.descripcion),
    p.habilidades.map((h) => el("article", { class: "habilidad" }, el("h3", {}, h.nombre), el("div", { class: "texto" }, h.texto))),
    p.documentos.map(documento),
    vista!.archivo.length
      ? el("div", { class: "archivo" }, el("h2", {}, "Archivo"), vista!.archivo.map((a) => el("details", {}, el("summary", {}, a.titulo), a.documentos.map(documento))))
      : null,
    el("p", { class: "centro" }, el("a", { class: "tenue", href: `${BASE}/p/${idPartida}` }, "¿No eres tú? Cambiar de nombre")),
  );
}

function pintarKit(): HTMLElement {
  const v = vista!;
  return el(
    "div",
    { class: "kit" },
    el("h2", {}, `Kit de supervivencia · ${v.inventario.length}/${v.totalHerramientas}`),
    el("div", { class: "barra" }, el("div", { style: `width:${(100 * v.inventario.length) / v.totalHerramientas}%` })),
    v.inventario.length
      ? el("ul", {}, v.inventario.map((i) => el("li", {}, el("strong", {}, i.nombre), el("span", { class: "tenue" }, ` · ${i.custodio}`))))
      : el("p", { class: "tenue" }, "Todavía vacío."),
  );
}

function pintarMensajes(): HTMLElement {
  const v = vista!;
  if (v.mensajes.length) {
    ultimoMensajeVisto = v.mensajes[v.mensajes.length - 1].id;
    localStorage.setItem(`visto:${idPartida}`, String(ultimoMensajeVisto));
  }
  return el(
    "div",
    { class: "mensajes" },
    v.mensajes.length ? [...v.mensajes].reverse().map((m) => bocadillo(m.voz, m.texto, hora(m.en))) : el("p", { class: "tenue" }, "Sin mensajes."),
  );
}

function pintarCabecera() {
  const cab = document.getElementById("cabecera");
  if (!cab) return;
  cab.replaceChildren(
    el("span", { class: "marca" }, vista?.titulo ?? "Desconexión"),
    el("span", { class: "puesto" }, vista?.puesto.nombre ?? ""),
    el("span", { id: "reloj" }),
    el("span", { class: `estado ${conectado ? "ok" : "ko"}`, title: conectado ? "Conectado" : "Sin conexión" }),
  );
  actualizarReloj();
}

function actualizarReloj() {
  const r = document.getElementById("reloj");
  const fin = vista?.fase?.cuentaFin;
  if (!r) return;
  r.textContent = fin ? mmss(fin - (Date.now() + conexion.desfase())) : "";
}

function pintarAviso() {
  const a = document.getElementById("aviso")!;
  a.replaceChildren();
  if (!aviso) return;
  a.append(
    el(
      "div",
      { class: `toast ${aviso.ok ? "ok" : "ko"}`, onclick: () => { aviso = null; pintarAviso(); } },
      aviso.voz ? el("strong", {}, voz(aviso.voz).nombre, ": ") : null,
      aviso.texto,
    ),
  );
}

function pintarPestanas() {
  const nav = document.getElementById("pestanas")!;
  const sinLeer = (vista?.mensajes ?? []).filter((m) => m.id > ultimoMensajeVisto).length;
  const boton = (id: Pestana, texto: string, extra?: string) =>
    el("button", { class: pestana === id ? "activa" : "", onclick: () => { pestana = id; pintar(); } }, texto, extra ? el("span", { class: "insignia" }, extra) : null);
  nav.replaceChildren(
    boton("ahora", "Ahora"),
    boton("ficha", "Ficha"),
    boton("kit", "Kit", vista ? `${vista.inventario.length}` : undefined),
    boton("mensajes", "Mensajes", sinLeer ? String(sinLeer) : undefined),
  );
}

function pintar() {
  if (!vista) return;
  document.body.dataset.tono = vista.fase?.tono ?? "normal";

  // Conservar lo que se está escribiendo y el foco al repintar.
  const valores = new Map<string, string>();
  raiz.querySelectorAll<HTMLInputElement>("[data-clave]").forEach((i) => valores.set(i.dataset.clave!, i.value));
  const foco = (document.activeElement as HTMLElement | null)?.dataset?.clave;
  const scroll = window.scrollY;

  const contenido =
    pestana === "ahora" ? pintarAhora() : pestana === "ficha" ? pintarFicha() : pestana === "kit" ? pintarKit() : pintarMensajes();
  raiz.replaceChildren(contenido);

  raiz.querySelectorAll<HTMLInputElement>("[data-clave]").forEach((i) => {
    const v = valores.get(i.dataset.clave!);
    if (v !== undefined) i.value = v;
    if (i.dataset.clave === foco) i.focus();
  });
  window.scrollTo(0, scroll);
  pintarCabecera();
  pintarPestanas();
}

// ---------- Pantalla de elegir nombre ----------

async function elegir() {
  document.getElementById("pestanas")!.hidden = true;
  const cab = document.getElementById("cabecera")!;
  cab.replaceChildren(el("span", { class: "marca" }, "Desconexión"));
  const r = await fetch(`${BASE}/api/partidas/${idPartida}`).catch(() => null);
  if (!r?.ok) {
    raiz.replaceChildren(el("div", { class: "espera" }, el("p", {}, "No encuentro esta partida. Revisa el enlace.")));
    return;
  }
  const datos = (await r.json()) as { puestos: { id: string; nombre: string; conectado: boolean }[] };
  const anterior = localStorage.getItem(`puesto:${idPartida}`);
  raiz.replaceChildren(
    el(
      "div",
      { class: "elegir" },
      el("h2", {}, "¿Quién eres?"),
      el("p", { class: "tenue" }, "Elige tu nombre. Lo que veas en tu pantalla es solo para ti."),
      datos.puestos.map((p) =>
        el(
          "a",
          {
            class: `quien ${p.id === anterior ? "anterior" : ""}`,
            href: `${BASE}/p/${idPartida}/${p.id}`,
            onclick: () => localStorage.setItem(`puesto:${idPartida}`, p.id),
          },
          el("span", {}, p.nombre),
          p.conectado ? el("span", { class: "tenue" }, "ya conectado") : null,
        ),
      ),
    ),
  );
}

if (puestoElegido) {
  jugar();
  setInterval(actualizarReloj, 1000);
  pintarCabecera();
} else {
  elegir();
}
