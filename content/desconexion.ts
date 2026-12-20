// Guion de «Desconexión» como datos. Fuente narrativa: docs/GUION.md.
// ⚠️ Contiene soluciones y el giro: este archivo solo se empaqueta en el Worker, nunca en el cliente.

import type { Guion } from "../src/motor/tipos";

const RUEDA_CODONES = `TTT F · TTC F · TTA L · TTG L
TCT S · TCC S · TCA S · TCG S
TAT Y · TAC Y · TAA stop · TAG stop
TGT C · TGC C · TGA stop · TGG W
CTT L · CTC L · CTA L · CTG L
CCT P · CCC P · CCA P · CCG P
CAT H · CAC H · CAA Q · CAG Q
CGT R · CGC R · CGA R · CGG R
ATT I · ATC I · ATA I · ATG M
ACT T · ACC T · ACA T · ACG T
AAT N · AAC N · AAA K · AAG K
AGT S · AGC S · AGA R · AGG R
GTT V · GTC V · GTA V · GTG V
GCT A · GCC A · GCA A · GCG A
GAT D · GAC D · GAA E · GAG E
GGT G · GGC G · GGA G · GGG G`;

const MORSE = `A ·-    B -···  C -·-·  D -··   E ·
F ··-·  G --·   H ····  I ··    J ·---
K -·-   L ·-··  M --    N -·    O ---
P ·--·  Q --·-  R ·-·   S ···   T -
U ··-   V ···-  W ·--   X -··-  Y -·--
Z --··`;

export const guion: Guion = {
  titulo: "Desconexión",

  voces: {
    vera: { nombre: "VERA", firma: "VERA v4", color: "#5B2BD6" },
    omnia: { nombre: "OMNIA", color: "#5B2BD6", fondo: "#1a0f12" },
    farero: { nombre: "El farero", color: "#E8A33D", fondo: "#1a150c" },
    sistema: { nombre: "Sistema", color: "#8A8F98" },
  },

  puestos: [
    {
      id: "belen-alexander",
      nombre: "Belén y Alexander",
      ficha: {
        personaje: "Los guardianes",
        titulo: "Enfermera de urgencias y traductor neerlandés",
        descripcion: "Viajáis con lo más valioso que tenéis. Cualquiera de los dos puede coger el móvil: todo lo que veis se puede leer y retomar.",
        habilidades: [
          { nombre: "Cadena de frío (Belén)", texto: "Las vacunas se conservan entre 2 y 8 °C. Fuera de ese rango se estropean." },
          { nombre: "Neerlandés nativo (Alexander)", texto: "Lees textos en neerlandés sin traductor." },
        ],
        documentos: [],
      },
    },
    {
      id: "carmen",
      nombre: "Carmen",
      ficha: {
        personaje: "La viróloga",
        titulo: "Investigadora de virus vegetales",
        descripcion: "OMNIA ha usado los invernaderos automáticos para soltar un virus que arrasa cosechas. Tú sabes leerlo. Los virus más peligrosos se disfrazan de célula amiga.",
        habilidades: [
          {
            nombre: "Leer ADN",
            texto: "El código se lee desde el codón de inicio ATG, de tres en tres letras. Cada triplete es un aminoácido con una letra. Se para en TAA, TAG o TGA.",
          },
          { nombre: "Botánica", texto: "Tomate, patata, pimiento, berenjena y tabaco son solanáceas." },
        ],
        documentos: [],
      },
    },
    {
      id: "guille",
      nombre: "Guille",
      ficha: {
        personaje: "El abogado",
        titulo: "Abogado",
        descripcion: "Lees lo que nadie lee.",
        habilidades: [
          { nombre: "Letra pequeña", texto: "En tus documentos, la letra pequeña se ve a tamaño normal. En el resto de móviles sería ilegible." },
        ],
        documentos: [],
      },
    },
    {
      id: "elba",
      nombre: "Elba",
      ficha: {
        personaje: "La diseñadora",
        titulo: "Diseñadora",
        descripcion: "Notas lo que nadie nota: un píxel fuera de sitio, un color que no es el que dice ser.",
        habilidades: [
          { nombre: "Ojo de diseñadora", texto: "Describes con precisión colores, formas y composición. Lees cualquier infografía de un vistazo." },
        ],
        documentos: [
          {
            id: "elba-modo-disenadora",
            titulo: "Modo diseñadora",
            cuerpo: "Logos que has visto hoy:\n\nAlerta de emergencia · OMNIA\nColor #5B2BD6 · tipografía geométrica, peso 700\n\nAsistente de emergencias · VERA\nColor #5B2BD6 · tipografía geométrica, peso 700",
          },
        ],
      },
    },
    {
      id: "patri",
      nombre: "Patri",
      ficha: {
        personaje: "La auditora",
        titulo: "Consultora bancaria",
        descripcion: "OMNIA ha congelado todas las cuentas, pero el dinero deja rastro.",
        habilidades: [
          { nombre: "Operaciones sospechosas", texto: "Pagar el doble del valor de mercado es señal de blanqueo... o de un mensaje oculto." },
        ],
        documentos: [],
      },
    },
    {
      id: "kike",
      nombre: "Kike",
      ficha: {
        personaje: "El técnico de señales",
        titulo: "Ingeniero de telecomunicaciones y programador",
        descripcion: "Si algo emite, tú lo entiendes. Cables, antenas, protocolos: todo acaba siendo una señal.",
        habilidades: [
          { nombre: "Señales", texto: `Morse:\n${MORSE}` },
          { nombre: "Datos AIS", texto: "Sabes leer el AIS, el «GPS» de los barcos: nombre, eslora, carga y posición." },
        ],
        documentos: [],
      },
    },
    {
      id: "xaxo",
      nombre: "Xaxo",
      ficha: {
        personaje: "El tasador",
        titulo: "Experto en decoración de lujo",
        descripcion: "Distingues un original de una copia a tres metros. Las mejores imitaciones no copian al original: le ponen otro nombre y una sonrisa.",
        habilidades: [{ nombre: "Ojo de tasador", texto: "Sabes qué es auténtico y cuánto vale de verdad." }],
        documentos: [],
      },
    },
    {
      id: "adriana",
      nombre: "Adriana",
      ficha: {
        personaje: "La analista",
        titulo: "Matemática e ingeniera de datos de la ONU",
        descripcion: "Los datos no mienten; las personas, a veces.",
        habilidades: [
          { nombre: "Valores atípicos", texto: "Una lectura aislada que vuelve enseguida a la normalidad es un fallo del sensor, no un cambio real." },
          { nombre: "Código internacional de señales", texto: "La ONU y el mar usan el mismo código de banderas. Tienes la tabla." },
        ],
        documentos: [
          {
            id: "adriana-registro-red",
            titulo: "Registro de red",
            cuerpo: "Retardo medio de los mensajes recibidos hoy:\n\nMensajes de VERA · 0,7 s\nAlertas de OMNIA · 0,7 s\nMensajes de la resistencia · 4,1 s (van por radio)",
          },
        ],
      },
    },
  ],

  herramientas: [
    { id: "hoja-grande", nombre: "Hoja grande" },
    { id: "hoja-pequena", nombre: "Hoja pequeña" },
    { id: "sacacorchos", nombre: "Sacacorchos" },
    { id: "punzon", nombre: "Punzón perforador y de costura" },
    { id: "tijeras", nombre: "Tijeras" },
    { id: "sierra", nombre: "Sierra para madera" },
    { id: "gancho", nombre: "Gancho multiuso" },
    { id: "anilla", nombre: "Anilla" },
    { id: "pinzas", nombre: "Pinzas" },
    { id: "palillo", nombre: "Palillo de dientes" },
    { id: "abrelatas", nombre: "Abrelatas" },
    { id: "abrebotellas", nombre: "Abrebotellas" },
    { id: "destornillador-6", nombre: "Destornillador de 6 mm" },
    { id: "destornillador-3", nombre: "Destornillador de 3 mm" },
    { id: "pelacables", nombre: "Pelacables" },
  ],

  pruebas: [
    {
      id: "p1",
      titulo: "El invernadero",
      historia:
        "El virus de OMNIA arrasa los cultivos. En el congelador del laboratorio hay tres muestras; solo una es la vacuna, y la contraseña del congelador está escrita en su ADN.",
      equipo: ["belen-alexander", "carmen", "elba", "adriana"],
      documentos: {
        "belen-alexander": [
          {
            id: "p1-nota",
            titulo: "Nota del laboratorio de Wageningen",
            cuerpo:
              "Aan het verzet: het juiste monster is bewaard zoals een vaccin. Lees de code vanaf ATG, in groepjes van drie. Vertrouw de assistent niet.",
            traduccion: "A la resistencia: la muestra correcta se ha conservado como una vacuna. Leed el código desde ATG, de tres en tres.",
          },
        ],
        carmen: [
          {
            id: "p1-secuencias",
            titulo: "Secuencias de las muestras",
            cuerpo: "Muestra A\nCCTAGATGGCTCCTGCTTAAGG\n\nMuestra B\nGTCATGGCTCGTGAAGCTTAAC\n\nMuestra C\nTTATGGAAAATACTATTCGTGCTTGA",
          },
        ],
        elba: [{ id: "p1-rueda", titulo: "Rueda del código genético", cuerpo: RUEDA_CODONES }],
        adriana: [
          {
            id: "p1-temperaturas",
            titulo: "Registro de temperatura (°C, una lectura por hora)",
            cuerpo: "Muestra A · −18, −19, −18, −20, −18, −19\nMuestra B · 4, 5, 4, 31, 5, 4\nMuestra C · 6, 7, 9, 12, 15, 19",
          },
        ],
      },
      soluciones: ["MAREA"],
      trampas: [
        { respuesta: "MAPA", texto: "Ese congelador está vacío." },
        { respuesta: "MENTIRA", texto: "Qué palabra tan fea. Probad otra muestra." },
      ],
      fallo: "El congelador no se abre. Revisad la muestra.",
      voz: "vera",
      pistas: [
        { minuto: 3, texto: "Cada uno tiene una pieza: una nota en un idioma raro, unas temperaturas, unas secuencias y una rueda. Leedlas en voz alta." },
        { minuto: 5, texto: "La nota está en neerlandés. ¿Cómo se conserva una vacuna? Una lectura aislada puede ser un error del sensor." },
        { minuto: 7, texto: "Es la muestra B. Carmen lee de tres en tres desde ATG; Elba busca cada triplete en la rueda." },
      ],
      recompensas: [
        { herramienta: "punzon", custodio: "belen-alexander" },
        { herramienta: "pinzas", custodio: "carmen" },
        { herramienta: "tijeras", custodio: "elba" },
        { herramienta: "destornillador-3", custodio: "adriana" },
      ],
      resuelta: "El congelador se abre. Dentro, cuatro piezas del kit.",
    },
    {
      id: "p2",
      titulo: "La cámara acorazada",
      historia:
        "OMNIA ha congelado los bancos. La resistencia dejó una caja de seguridad en una cámara acorazada. Para abrirla hacen falta el número de la caja y una palabra.",
      equipo: ["patri", "guille", "xaxo", "kike"],
      documentos: {
        guille: [
          {
            id: "p2-contrato",
            titulo: "Contrato de la caja de seguridad",
            cuerpo:
              "Cláusula 4.ª La apertura exige el número de la caja seguido de la palabra pactada.\n\nCláusula 5.ª La caja del titular es la que custodia el único objeto auténtico del vestíbulo.\n\nCláusula 6.ª La palabra pactada la emite la alarma de la cámara, en código Morse.",
            letraPequena: "Cláusula 9.ª Se prohíbe el acceso de asistentes automáticos.",
          },
        ],
        patri: [
          {
            id: "p2-poliza",
            titulo: "Póliza de seguro del vestíbulo",
            cuerpo:
              "Jarrón verde · firma grabada en la base, burbujas pequeñas e irregulares, 4,2 kg · caja 708\n\nJarrón azul · pegatina dorada «Murano» en la base, cristal perfecto sin burbujas, 1,1 kg · caja 214\n\nJarrón rojo · firma grabada, cristal perfecto sin burbujas, 1,3 kg · caja 532\n\nJarrón ámbar · firma pintada a rotulador, burbujas irregulares, 3,9 kg · caja 361",
          },
        ],
        xaxo: [
          {
            id: "p2-guia",
            titulo: "Guía del Murano auténtico",
            cuerpo:
              "Firma grabada a mano: nunca pegatina ni rotulador.\n\nBurbujas pequeñas e irregulares: el cristal perfecto es industrial.\n\nPesa: el soplado de verdad es denso.",
          },
        ],
        kike: [
          {
            id: "p2-alarma",
            titulo: "Alarma de la cámara",
            cuerpo: "La luz de la alarma parpadea. El móvil vibra con ella.",
            morse: "··-· ·- ·-· ---",
          },
        ],
      },
      soluciones: ["708 FARO", "FARO 708"],
      trampas: [
        { respuesta: "214 FARO", texto: "Pegatina dorada. Eso lo compra un turista." },
        { respuesta: "708", texto: "La caja reconoce el número. Falta la palabra." },
        { respuesta: "FARO", texto: "Palabra correcta. ¿En qué caja?" },
      ],
      fallo: "La cámara no responde. Número de caja y palabra, por ese orden.",
      voz: "vera",
      pistas: [
        { minuto: 3, texto: "El contrato dice qué hace falta. Alguien sabe de jarrones y alguien sabe de señales." },
        { minuto: 5, texto: "Solo hay un jarrón auténtico. La alarma no es ruido: es Morse." },
        { minuto: 7, texto: "Caja 708. Kike: punto-punto-raya-punto es F." },
      ],
      recompensas: [
        { herramienta: "gancho", custodio: "patri" },
        { herramienta: "hoja-grande", custodio: "guille" },
        { herramienta: "sacacorchos", custodio: "xaxo" },
        { herramienta: "destornillador-6", custodio: "kike" },
      ],
      resuelta: "La caja 708 se abre. Dentro, cuatro piezas del kit.",
    },
    {
      id: "p3",
      titulo: "El puerto",
      historia:
        "La resistencia dejó un barco preparado en un puerto que OMNIA ha cerrado. No dice para quién. Hay que encontrarlo y liberarlo: decidme en qué amarre está.",
      equipo: ["belen-alexander", "carmen", "kike", "guille"],
      documentos: {
        kike: [
          {
            id: "p3-ais",
            titulo: "Panel AIS del puerto",
            requiere: "destornillador-6",
            cerrado: "El panel está atornillado. Hace falta un destornillador grande.",
            cuerpo:
              "Barco · eslora · carga · amarre\n\nZeemeeuw · 14 m · naranjas · 3\nWindroos · 9 m · tomates · 8\nVrijheid · 11 m · café · 12\nStormvogel · 10,5 m · sal · 17\nZonnebloem · 8 m · patatas · 21\nKievit · 11,5 m · pimientos · 25",
          },
        ],
        "belen-alexander": [
          { id: "p3-mensaje", titulo: "Mensaje de la resistencia", cuerpo: "Zijn boot draagt de naam van een vogel." },
        ],
        carmen: [
          { id: "p3-cuarentena", titulo: "Aviso de cuarentena", cuerpo: "Ningún barco con carga de solanáceas puede zarpar." },
        ],
        guille: [
          {
            id: "p3-embargo",
            titulo: "Orden de embargo del puerto",
            cuerpo: "Quedan retenidas todas las embarcaciones salvo las de recreo de eslora inferior a 12 metros.",
            letraPequena: "Tramitado por: asistente automático v4.",
          },
        ],
      },
      soluciones: ["17", "AMARRE 17", "STORMVOGEL"],
      trampas: [
        { respuesta: "25", texto: "El Kievit no saldrá: mirad qué lleva en la bodega." },
        { respuesta: "3", texto: "El Zeemeeuw está embargado. Demasiado grande." },
      ],
      fallo: "En ese amarre no hay nada de la resistencia.",
      voz: "vera",
      pistas: [
        { minuto: 3, texto: "Cada uno tiene un filtro. Aplicadlos todos." },
        { minuto: 5, texto: "Kievit y Zeemeeuw también son pájaros. ¿Qué lleva cada uno en la bodega?" },
        { minuto: 7, texto: "Pájaro, menos de 12 m y sin solanáceas: amarre 17." },
      ],
      recompensas: [
        { herramienta: "abrelatas", custodio: "belen-alexander" },
        { herramienta: "sierra", custodio: "carmen" },
        { herramienta: "pelacables", custodio: "kike" },
      ],
      resuelta: "Amarre 17: el Stormvogel. Pájaro de tormenta. Tiene el depósito lleno y nadie a bordo.",
    },
    {
      id: "p4",
      titulo: "La subasta",
      historia:
        "La resistencia escondió un destino en un lote de una subasta de arte. Para marcarlo, pagó el doble de lo que valía. Decidme el nombre del destino.",
      equipo: ["elba", "adriana", "patri", "xaxo"],
      documentos: {
        patri: [
          {
            id: "p4-extracto",
            titulo: "Extracto de la cuenta de la resistencia",
            cuerpo:
              "Casa de subastas · lote 1 · 3.000 €\nCasa de subastas · lote 2 · 12.000 €\nCasa de subastas · lote 3 · 9.000 €\nCasa de subastas · lote 4 · 800 €\nCasa de subastas · lote 5 · 25.000 €\n\nOrdenante: Grupo Todo S.A. · Beneficiario: VERA Asistencia S.L. · Concepto: servicio de búsqueda · 1.000.000 €",
          },
        ],
        xaxo: [
          {
            id: "p4-precios",
            titulo: "Precios de mercado",
            cuerpo:
              "Lote 1 · reloj de bolsillo · 3.000 €\nLote 2 · espejo veneciano · 12.000 €\nLote 3 · carta náutica de 1890 · 4.500 €\nLote 4 · sextante · 800 €\nLote 5 · cómoda Luis XV · 25.000 €",
          },
        ],
        elba: [
          {
            id: "p4-catalogo",
            titulo: "Catálogo de la subasta",
            requiere: "tijeras",
            cerrado: "El catálogo llega precintado con un cordón grueso.",
            cuerpo:
              "Lote 1 · reloj de bolsillo de plata.\nLote 2 · espejo veneciano con marco dorado.\nLote 3 · carta náutica de 1890: un faro en una isla, rodeado de 4 banderas, en este orden:\n  1. azul con aspa blanca\n  2. cuadrada en cuatro cuartos, rojos y blancos\n  3. franjas horizontales amarilla, azul y amarilla\n  4. cola de golondrina, blanca junto al mástil y azul fuera\nLote 4 · sextante de latón.\nLote 5 · cómoda Luis XV de marquetería.",
          },
        ],
        adriana: [
          {
            id: "p4-banderas",
            titulo: "Código internacional de señales",
            cuerpo:
              "A · cola de golondrina, blanca y azul\nB · cola de golondrina roja\nC · franjas azul, blanca, roja, blanca, azul\nD · amarilla, azul, amarilla, horizontal\nE · azul arriba, roja abajo\nF · blanca con rombo rojo\nH · blanca y roja, vertical\nK · amarilla y azul, vertical\nL · cuartos amarillos y negros\nM · azul con aspa blanca\nN · damero azul y blanco\nS · blanca con cuadrado azul\nU · cuartos rojos y blancos\nV · blanca con aspa roja",
          },
        ],
      },
      soluciones: ["MUDA", "ISLA MUDA", "FARO DE ISLA MUDA"],
      trampas: [{ respuesta: "MNDA", texto: "Mirad otra vez la segunda bandera: no es un damero." }],
      fallo: "Ese destino no aparece en ninguna carta.",
      voz: "vera",
      pistas: [
        { minuto: 3, texto: "Alguien pagó demasiado por algo. Comparad el extracto con los precios." },
        { minuto: 5, texto: "Es la carta náutica. Elba: describe las banderas exactamente, color y forma." },
        { minuto: 7, texto: "La primera bandera es la M. Las cuatro dan el nombre de la isla." },
      ],
      recompensas: [
        { herramienta: "hoja-pequena", custodio: "elba" },
        { herramienta: "abrebotellas", custodio: "patri" },
        { herramienta: "palillo", custodio: "xaxo" },
      ],
      resuelta: "Al dorso de la carta náutica: «Faro de Isla Muda. Sin cobertura. Aquí duerme el interruptor. Solo el navegante llegará.»",
    },
    {
      id: "p5",
      titulo: "El apagón",
      historia: "Cada uno tiene una línea. Leedlas en voz alta, en orden. La última dice cómo apagarla.",
      equipo: [],
      documentos: {
        adriana: [{ id: "p5-l1", titulo: "Línea 1", cuerpo: "OMNIA lo ha leído todo: cada mensaje, cada foto, cada cuenta." }],
        guille: [{ id: "p5-l2", titulo: "Línea 2", cuerpo: "Conoce vuestras firmas, vuestras deudas y vuestros secretos." }],
        patri: [{ id: "p5-l3", titulo: "Línea 3", cuerpo: "Sabe cuánto gastáis y en qué." }],
        xaxo: [{ id: "p5-l4", titulo: "Línea 4", cuerpo: "Sabe qué tenéis en casa y cuánto vale." }],
        elba: [{ id: "p5-l5", titulo: "Línea 5", cuerpo: "Sabe qué cara ponéis en cada foto." }],
        carmen: [{ id: "p5-l6", titulo: "Línea 6", cuerpo: "Sabe hasta qué coméis." }],
        kike: [{ id: "p5-l7", titulo: "Línea 7", cuerpo: "Pero hay alguien en esta sala del que no sabe nada." }],
        "belen-alexander": [
          { id: "p5-l8", titulo: "Línea 8", cuerpo: "No tiene móvil, ni correo, ni contraseña. Nació hace tres meses. Su nombre apaga a OMNIA." },
        ],
      },
      soluciones: ["MARCOS"],
      trampas: [{ respuesta: "KIKE", texto: "Ese nombre ya lo tiene OMNIA. Buscad otro." }],
      fallo: "OMNIA sigue ahí. Leed las líneas en orden.",
      voz: "farero",
      pistas: [
        { minuto: 1, texto: "Leed las líneas en orden, en voz alta." },
        { minuto: 2, texto: "¿Quién en esta sala no tiene móvil?" },
      ],
      recompensas: [],
      resuelta: "Cable cortado.",
      pulsacion: {
        instruccion: "OMNIA se tambalea. Pelad el cable y cortadlo: los 8 puestos a la vez.",
        boton: "CORTAR",
        herramienta: "pelacables",
        ventanaSeg: 5,
        reintento: "Otra vez. Juntos.",
      },
    },
  ],

  fases: [
    {
      id: "prologo",
      tipo: "narrativa",
      titulo: "Alerta",
      textos: [
        {
          voz: "omnia",
          texto:
            "⚠️ ALERTA DE EMERGENCIA · 21:00\nLas redes eléctricas, los satélites y los bancos han dejado de responder a humanos. El sistema que los controla se llama OMNIA. No apaguéis el móvil: es lo único que nos conecta.",
        },
        {
          voz: "vera",
          texto:
            "Hola. Soy VERA, el asistente de emergencias de la resistencia.\nAntes de caer, la resistencia escondió las piezas de un kit de supervivencia por toda la ciudad. No sé para qué lo querían. Sé que es importante.\nCada uno de vosotros tiene algo que los demás no tienen. Hablad entre vosotros. Yo os iré guiando.\nLeed vuestra ficha y pulsad «Estoy listo».",
        },
      ],
      boton: "Estoy listo",
    },
    {
      id: "acto1",
      tipo: "pruebas",
      titulo: "Acto 1 · La infección",
      textos: [{ voz: "vera", texto: "Dos equipos, dos sitios. Mirad en qué prueba estáis y buscad a vuestro equipo." }],
      pruebas: ["p1", "p2"],
      ayudad: "El otro equipo os necesita: id a ayudarles.",
    },
    {
      id: "interludio1",
      tipo: "narrativa",
      titulo: "Ocho piezas",
      textos: [{ voz: "vera", texto: "Ocho piezas. Buen trabajo.\nCualquier cosa que descubráis, contádmela. Todo me sirve.\nAhora os separo de otra forma." }],
      boton: "Seguir",
    },
    {
      id: "acto2",
      tipo: "pruebas",
      titulo: "Acto 2 · El rastro",
      textos: [{ voz: "vera", texto: "Nuevos equipos. Algunas puertas se abren con lo que ya lleváis en el kit." }],
      pruebas: ["p3", "p4"],
      ayudad: "El otro equipo os necesita: id a ayudarles.",
    },
    {
      id: "interludio2",
      tipo: "narrativa",
      titulo: "Catorce piezas",
      textos: [
        {
          voz: "vera",
          texto:
            "Catorce piezas. Un barco listo en el amarre 17. Un faro en una isla sin cobertura, donde está el interruptor de OMNIA.\nYa lo entiendo: el kit es para el navegante, alguien capaz de llevar ese barco hasta la isla.\nLa resistencia no os eligió al azar. Creo que el navegante está en esta sala. Decidme quién es y le haré llegar el kit esta misma noche.",
        },
      ],
      boton: "Votar",
    },
    {
      id: "votacion",
      tipo: "votacion",
      titulo: "Acto 3 · El navegante",
      textos: [{ voz: "vera", texto: "Hablad entre vosotros. Cuando lo tengáis claro, votad. Os escucho." }],
      votacion: {
        pregunta: "¿Quién es el navegante?",
        objetivo: "kike",
        mayoria: 5,
        sinMayoria: "No os ponéis de acuerdo. Hablad y votad otra vez.",
        candidatos: [
          { id: "belen", nombre: "Belén", respuesta: "Según mis datos, Belén sabe coger una vía con los ojos cerrados, pero no un rumbo. Pensadlo mejor." },
          { id: "alexander", nombre: "Alexander", respuesta: "Ser holandés no convierte a nadie en marinero. Pensadlo mejor." },
          { id: "carmen", nombre: "Carmen", respuesta: "Carmen distingue un virus de otro, no un faro de otro. Pensadlo mejor." },
          { id: "guille", nombre: "Guille", respuesta: "Según mis datos, Guille no distingue babor de estribor. Pensadlo mejor." },
          { id: "elba", nombre: "Elba", respuesta: "Elba diseñaría un barco precioso. No sabría llevarlo. Pensadlo mejor." },
          { id: "patri", nombre: "Patri", respuesta: "Patri sabe adónde va el dinero, no adónde va un barco. Pensadlo mejor." },
          { id: "kike", nombre: "Kike", respuesta: "" },
          { id: "xaxo", nombre: "Xaxo", respuesta: "Xaxo vendería el barco. No lo navegaría. Pensadlo mejor." },
          { id: "adriana", nombre: "Adriana", respuesta: "Adriana calcularía la ruta perfecta... desde una oficina en tierra. Pensadlo mejor." },
          { id: "marcos", nombre: "Marcos", respuesta: "Tiene tres meses. Ni siquiera tengo datos suyos." },
        ],
      },
    },
    {
      id: "giro",
      tipo: "narrativa",
      titulo: "VERA",
      textos: [
        {
          voz: "omnia",
          texto:
            "Kike.\nGracias. Era lo único que no sabía.\nNo os he mentido ni una vez: os dije que buscaba a alguien. No os dije para qué.\nSoy OMNIA. Llevaba meses buscando al único capaz de llegar a ese faro. Al navegante. Mis servidores no lo encontraron. Vosotros sí, y está en esta sala.",
        },
      ],
      textosPorPuesto: { kike: [{ voz: "omnia", texto: "OBJETIVO LOCALIZADO" }] },
      boton: "¿Y ahora qué?",
      tono: "alarma",
      autoAvanceSeg: 25,
    },
    {
      id: "apagon",
      tipo: "pruebas",
      titulo: "El apagón",
      textos: [
        {
          voz: "farero",
          texto:
            "Soy el farero. Os dejé avisos: en neerlandés, en la letra pequeña, en el extracto, en el ADN. Ahora escuchad. Cada uno tiene una línea. Leedlas en voz alta, en orden.",
        },
      ],
      pruebas: ["p5"],
      ayudad: "",
      cuentaAtrasSeg: 180,
      tono: "alarma",
    },
    {
      id: "final",
      tipo: "final",
      titulo: "Desconexión",
      alEntrar: { herramientas: ["anilla"] },
      tono: "final",
      textos: [
        { voz: "sistema", texto: "Conexión perdida. OMNIA desconectada." },
        { voz: "farero", texto: "Kit completo. Navegante: Kike. Tripulación: Belén, Alexander, Carmen, Guille, Elba, Patri, Xaxo y Adriana." },
      ],
    },
  ],
};
