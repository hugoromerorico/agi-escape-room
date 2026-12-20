// Panel de game master: estado en directo de la partida y controles.

import type { AccionGM } from "../motor/tipos";
import type { VistaGM } from "../motor/vistas";
import { BASE } from "../base";
import { conectar, el, hora, mmss, type Conexion } from "./comun";

const raiz = document.getElementById("app")!;
const idPartida = location.pathname.slice(BASE.length).split("/")[2] ?? "";
let clave = localStorage.getItem("gm:clave") ?? "";
let vista: VistaGM | null = null;
let conexion: Conexion | null = null;
let conectado = false;
let ensayo = false;
let avisoTimer: number | undefined;

function mostrarAviso(texto: string) {
  const a = document.getElementById("aviso")!;
  a.replaceChildren(el("div", { class: "toast ko" }, texto));
  clearTimeout(avisoTimer);
  avisoTimer = window.setTimeout(() => a.replaceChildren(), 5000);
}

function recientes(): string[] {
  try {
    return JSON.parse(localStorage.getItem("gm:partidas") ?? "[]");
  } catch {
    return [];
  }
}

// ---------- Inicio: clave y elección de partida ----------

function pintarInicio() {
  const inputClave = el("input", { type: "password", placeholder: "Clave de game master", value: clave }) as HTMLInputElement;
  const inputId = el("input", { type: "text", placeholder: "Código de partida" }) as HTMLInputElement;
  const error = el("p", { class: "alerta" });
  raiz.replaceChildren(
    el(
      "div",
      { class: "inicio" },
      el("h1", {}, "Desconexión · Game master"),
      inputClave,
      el(
        "button",
        {
          class: "principal",
          onclick: async () => {
            clave = inputClave.value.trim();
            localStorage.setItem("gm:clave", clave);
            const r = await fetch(`${BASE}/api/partidas`, { method: "POST", headers: { authorization: `Bearer ${clave}` } });
            if (!r.ok) {
              error.textContent = r.status === 401 ? "Clave incorrecta." : `Error ${r.status}`;
              return;
            }
            const { id } = (await r.json()) as { id: string };
            localStorage.setItem("gm:partidas", JSON.stringify([id, ...recientes()].slice(0, 10)));
            location.href = `${BASE}/gm/${id}`;
          },
        },
        "Nueva partida",
      ),
      el(
        "form",
        {
          class: "fila",
          onsubmit: (ev: Event) => {
            ev.preventDefault();
            clave = inputClave.value.trim();
            localStorage.setItem("gm:clave", clave);
            if (inputId.value.trim()) location.href = `${BASE}/gm/${inputId.value.trim().toLowerCase()}`;
          },
        },
        inputId,
        el("button", { type: "submit" }, "Abrir"),
      ),
      error,
      recientes().length ? el("div", {}, el("h2", {}, "Recientes"), el("ul", {}, recientes().map((id) => el("li", {}, el("a", { href: `${BASE}/gm/${id}` }, id))))) : null,
    ),
  );
}

// ---------- Panel ----------

function accion(a: AccionGM) {
  if (!conexion?.enviar(a)) mostrarAviso("Sin conexión con la partida.");
}

function ahora() {
  return Date.now() + (conexion?.desfase() ?? 0);
}

function nombre(id: string | null) {
  return vista?.guion.puestos.find((p) => p.id === id)?.nombre ?? "Todos";
}

function enlace(puesto: string): string {
  return `${location.origin}${BASE}/p/${idPartida}/${puesto}`;
}

function seccion(titulo: string, ...hijos: Parameters<typeof el>[2][]) {
  return el("section", { class: "panel" }, el("h2", {}, titulo), ...hijos);
}

function pintarPanel() {
  if (!vista) return;
  const v = vista;
  const e = v.estado;
  const fase = v.guion.fases[e.fase];

  const selFase = el("select", {}, v.guion.fases.map((f, i) => el("option", { value: i, selected: i === e.fase }, `${i + 1}. ${f.titulo}`))) as HTMLSelectElement;

  const cabecera = el(
    "header",
    { class: "gm-cabecera" },
    el("div", {}, el("strong", {}, `Partida ${idPartida}`), " · ", el("span", { class: `estado ${conectado ? "ok" : "ko"}` }), conectado ? " conectado" : " sin conexión"),
    el(
      "div",
      { class: "fase-actual" },
      fase ? `${e.fase + 1}/${v.guion.fases.length} · ${fase.titulo}` : "Sala de espera",
      e.faseInicio ? el("span", { class: "tenue", id: "t-fase" }) : null,
      e.cuentaFin ? el("span", { class: "cuenta", id: "t-cuenta" }) : null,
    ),
    el(
      "div",
      { class: "fila" },
      e.fase === -1 ? el("button", { class: "principal", onclick: () => accion({ t: "iniciar" }) }, "▶ Empezar partida") : el("button", { onclick: () => accion({ t: "avanzar" }) }, "Avanzar fase ⏭"),
      selFase,
      el("button", { class: "secundario", onclick: () => confirm(`¿Ir a «${v.guion.fases[+selFase.value].titulo}»?`) && accion({ t: "irAFase", fase: +selFase.value }) }, "Ir"),
      e.cuentaFin ? el("button", { onclick: () => accion({ t: "ampliarCuenta", segundos: 60 }) }, "+1 min") : null,
      el(
        "label",
        { class: "interruptor" },
        el("input", { type: "checkbox", checked: e.pistasAuto, onchange: (ev: Event) => accion({ t: "pistasAuto", activas: (ev.target as HTMLInputElement).checked }) }),
        " Pistas automáticas",
      ),
      el("button", { class: "secundario", onclick: () => { ensayo = !ensayo; pintarPanel(); } }, ensayo ? "Cerrar ensayo" : "Modo ensayo"),
    ),
  );

  // Puestos
  const compartido = `${location.origin}${BASE}/p/${idPartida}`;
  const puestos = seccion(
    "Puestos",
    el(
      "p",
      { class: "fila" },
      "Enlace para todos: ",
      el("a", { href: compartido, target: "_blank" }, compartido),
      el("button", { class: "mini", onclick: () => navigator.clipboard.writeText(compartido) }, "Copiar"),
    ),
    el(
      "table",
      {},
      el("tr", {}, ["Puesto", "Conexión", "Listo", "Voto", "", ""].map((t) => el("th", {}, t))),
      v.guion.puestos.map((p) =>
        el(
          "tr",
          {},
          el("td", {}, p.nombre),
          el("td", {}, v.conectados[p.id] ? `🟢 ${v.conectados[p.id]}` : "⚪"),
          el("td", {}, e.listos.includes(p.id) ? "✓" : ""),
          el("td", {}, v.guion.candidatos.find((c) => c.id === e.votacion.votos[p.id])?.nombre ?? ""),
          el(
            "td",
            {},
            el("a", { class: "mini", href: enlace(p.id), target: "_blank" }, "Abrir su pantalla"),
          ),
          el("td", {}, el("button", { class: "mini secundario", onclick: () => accion({ t: "reiniciarPuesto", puesto: p.id }) }, "Reiniciar")),
        ),
      ),
    ),
  );

  // Pruebas
  const activas = fase?.pruebas ?? [];
  const pruebas = seccion(
    "Pruebas",
    v.guion.pruebas.map((p) => {
      const ep = e.pruebas[p.id];
      const activa = activas.includes(p.id);
      const sig = p.pistas[ep.pistas];
      return el(
        "article",
        { class: `gm-prueba ${activa ? "activa" : ""} ${ep.resuelta ? "resuelta" : ""}` },
        el(
          "h3",
          {},
          `${p.titulo} `,
          ep.resuelta ? "✓" : activa ? "● en curso" : "",
          activa && ep.inicio && !ep.resuelta ? el("span", { class: "tenue", "data-desde": ep.inicio }) : null,
        ),
        el("p", { class: "tenue" }, p.equipo.map(nombre).join(", ")),
        el("p", {}, "Solución: ", el("code", {}, p.soluciones.join(" | ")), p.pulsacion ? (ep.pulsacionAbierta ? ` · pulsación abierta (${Object.keys(ep.pulsaciones).length})` : " · luego pulsación") : ""),
        el("p", {}, `Pistas: ${ep.pistas}/${p.pistas.length}`, sig ? el("span", { class: "tenue" }, ` · siguiente (min ${sig.minuto}): ${sig.texto}`) : null),
        ep.intentos.length
          ? el("p", { class: "intentos" }, "Intentos: ", ep.intentos.slice(-6).map((i) => el("span", { class: i.ok ? "ok" : "ko" }, `${nombre(i.puesto)}: ${i.respuesta}`)))
          : null,
        el(
          "div",
          { class: "fila" },
          el("button", { disabled: !sig || ep.resuelta || !activa, onclick: () => accion({ t: "pista", prueba: p.id }) }, "Enviar pista"),
          el("button", { class: "secundario", disabled: ep.resuelta, onclick: () => confirm(`¿Dar por resuelta «${p.titulo}»?`) && accion({ t: "resolverPrueba", prueba: p.id }) }, "Resolver"),
        ),
      );
    }),
  );

  // Votación
  let votacion: HTMLElement | null = null;
  if (fase?.tipo === "votacion") {
    const recuento: Record<string, number> = {};
    for (const c of Object.values(e.votacion.votos)) recuento[c] = (recuento[c] ?? 0) + 1;
    const selCand = el("select", {}, v.guion.candidatos.map((c) => el("option", { value: c.id }, c.nombre))) as HTMLSelectElement;
    votacion = seccion(
      `Votación · ronda ${e.votacion.ronda}`,
      el("p", {}, `Han votado ${Object.keys(e.votacion.votos).length}/${v.guion.puestos.length}`),
      el("ul", {}, Object.entries(recuento).map(([c, n]) => el("li", {}, `${v.guion.candidatos.find((x) => x.id === c)?.nombre}: ${n}`))),
      e.votacion.ultimo ? el("p", { class: "tenue" }, `Ronda anterior: ${e.votacion.ultimo.texto}`) : null,
      el(
        "div",
        { class: "fila" },
        el("button", { onclick: () => accion({ t: "cerrarVotacion" }) }, "Cerrar votación"),
        selCand,
        el("button", { class: "secundario", onclick: () => accion({ t: "forzarVoto", candidato: selCand.value }) }, "Forzar resultado"),
      ),
    );
  }

  // Mensaje libre
  const selVoz = el("select", {}, Object.entries(v.guion.voces).map(([id, vz]) => el("option", { value: id }, vz.nombre))) as HTMLSelectElement;
  const selPara = el("select", {}, el("option", { value: "" }, "Todos"), v.guion.puestos.map((p) => el("option", { value: p.id }, p.nombre))) as HTMLSelectElement;
  const texto = el("textarea", { rows: 2, placeholder: "Texto de la pista o mensaje" }) as HTMLTextAreaElement;
  const mensaje = seccion(
    "Mensaje o pista libre",
    el("div", { class: "fila" }, selVoz, selPara),
    texto,
    el(
      "button",
      {
        onclick: () => {
          if (!texto.value.trim()) return;
          accion({ t: "mensaje", voz: selVoz.value, texto: texto.value, para: selPara.value ? [selPara.value] : null });
          texto.value = "";
        },
      },
      "Enviar",
    ),
  );

  // Inventario
  const selHerr = el("select", {}, v.guion.herramientas.filter((h) => !e.inventario.some((i) => i.herramienta === h.id)).map((h) => el("option", { value: h.id }, h.nombre))) as HTMLSelectElement;
  const selCust = el("select", {}, el("option", { value: "" }, "Todos"), v.guion.puestos.map((p) => el("option", { value: p.id }, p.nombre))) as HTMLSelectElement;
  const inventario = seccion(
    `Kit · ${e.inventario.length}/${v.guion.herramientas.length}`,
    el(
      "ul",
      {},
      e.inventario.map((i) =>
        el(
          "li",
          {},
          `${v.guion.herramientas.find((h) => h.id === i.herramienta)?.nombre} · ${nombre(i.custodio)} `,
          el("button", { class: "mini secundario", onclick: () => accion({ t: "quitarHerramienta", herramienta: i.herramienta }) }, "Quitar"),
        ),
      ),
    ),
    el(
      "div",
      { class: "fila" },
      selHerr,
      selCust,
      el("button", { onclick: () => selHerr.value && accion({ t: "darHerramienta", herramienta: selHerr.value, custodio: selCust.value || null }) }, "Dar"),
    ),
  );

  const registro = seccion(
    "Mensajes enviados",
    el(
      "div",
      { class: "registro" },
      [...e.mensajes].reverse().slice(0, 40).map((m) =>
        el("div", {}, el("span", { class: "tenue" }, `${hora(m.en)} ${v.guion.voces[m.voz]?.nombre ?? m.voz} → ${m.para ? m.para.map(nombre).join(", ") : "todos"}: `), m.texto),
      ),
    ),
  );

  const peligro = seccion(
    "Reinicio",
    el("button", { class: "peligro", onclick: () => confirm("¿Reiniciar la partida entera? Se pierde todo el progreso.") && accion({ t: "reiniciarPartida" }) }, "Reiniciar partida"),
  );

  const ensayoGrid = ensayo
    ? el(
        "div",
        { class: "ensayo" },
        v.guion.puestos.map((p) => el("div", { class: "marco" }, el("div", { class: "tenue" }, p.nombre), el("iframe", { src: enlace(p.id), title: p.nombre }))),
      )
    : null;

  const foco = document.activeElement;
  const enEdicion = foco instanceof HTMLTextAreaElement || foco instanceof HTMLSelectElement || foco instanceof HTMLInputElement;
  if (enEdicion && raiz.contains(foco) && !ensayoGrid) {
    // No repintar mientras se escribe un mensaje; se actualiza al terminar.
    pendiente = true;
    return;
  }
  raiz.replaceChildren(
    cabecera,
    ensayoGrid ?? "",
    el("div", { class: "columnas" }, el("div", {}, puestos, votacion ?? "", pruebas), el("div", {}, mensaje, inventario, registro, peligro)),
  );
  actualizarTiempos();
}

let pendiente = false;
document.addEventListener("focusout", () => {
  setTimeout(() => {
    if (pendiente) {
      pendiente = false;
      pintarPanel();
    }
  }, 50);
});

function actualizarTiempos() {
  if (!vista) return;
  const t = ahora();
  const e = vista.estado;
  const tf = document.getElementById("t-fase");
  if (tf && e.faseInicio) tf.textContent = ` · ${mmss(t - e.faseInicio)}`;
  const tc = document.getElementById("t-cuenta");
  if (tc && e.cuentaFin) tc.textContent = ` · cuenta atrás ${mmss(e.cuentaFin - t)}`;
  document.querySelectorAll<HTMLElement>("[data-desde]").forEach((s) => (s.textContent = ` · ${mmss(t - Number(s.dataset.desde))}`));
}

if (!idPartida || !clave) {
  pintarInicio();
} else {
  raiz.replaceChildren(
    el(
      "div",
      { class: "inicio" },
      el("p", { class: "tenue" }, `Conectando con la partida ${idPartida}…`),
      el("p", { class: "tenue" }, "Si no conecta, la clave o el código no son correctos."),
      el("button", { class: "secundario", onclick: () => { localStorage.removeItem("gm:clave"); location.href = `${BASE}/gm`; } }, "Cambiar clave"),
    ),
  );
  conexion = conectar(
    `${BASE}/api/partidas/${idPartida}/ws?clave=${encodeURIComponent(clave)}`,
    (datos) => {
      if (datos.t === "gm") {
        vista = datos;
        pintarPanel();
      } else if (datos.t === "aviso") {
        mostrarAviso(datos.texto);
      }
    },
    (c) => {
      conectado = c;
      if (vista) pintarPanel();
    },
  );
  setInterval(actualizarTiempos, 1000);
}
