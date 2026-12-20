# Registro de decisiones

| Fecha | Decisión | Motivo |
|---|---|---|
| 2026-12-20 | Todos en la misma sala, cada uno con su móvil | Formato de la reunión |
| 2026-12-20 | Duración objetivo ~30 min: 3 actos cortos, 4-5 pruebas, equipos en paralelo | Pedido por Hugo |
| 2026-12-20 | Kike juega sin saber que es el protagonista | Sorpresa final |
| 2026-12-20 | Belén y Alexander comparten puesto (8 puestos) | Poder atender al bebé por turnos |
| 2026-12-20 | Regalo físico: navaja multiusos de 15 herramientas; cada puesto gana ~2 | Kike se está sacando la licencia de navegación |
| 2026-12-20 | Premisa: el kit es para "el navegante", el único que puede llegar por mar a un lugar sin red y desconectar a la IA | Conecta la navaja con la navegación y con su perfil de teleco |
| 2026-12-20 | Panel de game master para Hugo | Poder dar pistas y desbloquear en directo para que la partida fluya |
| 2026-12-20 | Asistente guía con textos guionizados, sin LLM (se valorará en el futuro) | Simplicidad y control del guion |
| 2026-12-20 | Cloudflare Workers + Durable Objects | Tiempo real y despliegue en dominio propio |
| 2026-12-20 | Cada paso del plan se trabaja en un hilo separado | Organización de Hugo |
| 2026-12-20 | Título: «Desconexión». IA = OMNIA | |
| 2026-12-20 | Identidad por una transmisión en trozos: Kilo India Kilo Echo | Encaja con la navegación y produce un «¡ajá!» colectivo |
| 2026-12-20 | Palabra de apagado: MARCOS, el único sin huella digital | Da un papel al bebé y al puesto compartido en el clímax |
| 2026-12-20 | Pilares: colaboración asimétrica, falsa seguridad, transición a la realidad | Consejos de diseño aportados por Hugo |
| 2026-12-20 | 5 pruebas: P1 Invernadero, P2 Cámara, P3 Puerto, P4 Subasta, P5 Indicativo + Apagón | Cada una cruza 3-4 puestos y usa su profesión |
| 2026-12-20 | Cada puesto salvo Kike recibe una señal del giro | Cadena secreta repartida: nadie lo descubre solo y Kike no se delata |
| 2026-12-20 | Algunas herramientas son llaves de pasos posteriores | Cadenas de valor: el kit tiene uso dentro del juego |
| 2026-12-20 | Sin derrota: cuentas atrás ampliables por el GM | Partida de 30 min entre amigos; no debe atascarse |
| 2026-12-20 | Volcar el guion a `content/` en el paso 2, cuando exista el esquema del motor | Evitar definir el formato de datos dos veces |
| 2026-12-20 | Asistente = VERA, sin anagrama ni relación directa de nombre con OMNIA | Hugo: NAOMI/OMNIA era demasiado evidente |
| 2026-12-20 | No se habla del navegante ni de navegar antes del giro; el kit empieza sin destinatario | Hugo: sus amigos lo adivinarían |
| 2026-12-20 | Final sin coreografía: Hugo le da la navaja a Kike de forma natural | Petición de Hugo |
| 2026-12-20 | El navegante se identifica por votación entre los jugadores; se elimina la transmisión Kilo India Kilo Echo | Hugo: menos forzado; la pista es solo "navegante" |
| 2026-12-20 | Sin anécdotas por ahora; Hugo puede añadir matices en las iteraciones finales | Decisión de Hugo |
| 2026-12-20 | Guille y Adriana custodian una sola herramienta | Aprobado por Hugo |
| 2026-12-20 | Guion como TypeScript tipado (`content/desconexion.ts`) en vez de JSON | El compilador avisa si falta un campo o una referencia; sigue siendo solo datos |
| 2026-12-20 | Panel de GM protegido con una clave (`GM_CLAVE`) | Solo Hugo ve soluciones y controles |
| 2026-12-20 | Fases narrativas avanzan cuando pulsan los 8 o el GM; las de pruebas, solas al resolverse todas | Ritmo marcado por el grupo, con el GM como red de seguridad |
| 2026-12-20 | Solo el equipo de una prueba puede enviar su respuesta | Mantiene los equipos; los demás ayudan hablando |
| 2026-12-20 | El giro pasa solo al apagón a los 25 s; la cuenta atrás de 3:00 empieza en el apagón | Da tiempo a leer el giro sin que corra el reloj |
| 2026-12-20 | En la votación se puede cambiar el voto hasta que votan los 8 | Permite convencerse hablando |
| 2026-12-20 | Frases de VERA para cada candidato y respuestas trampa nuevas (P2, P3, P4, P5) como borrador | Hugo las revisará |
| 2026-12-20 | Rueda de codones, banderas y catálogo, en texto por ahora | Los visuales son del paso 3; así ya se puede ensayar |
| 2026-12-20 | Modo ensayo como rejilla de los 8 móviles en el panel de GM | Probar la partida entera desde un ordenador |
| 2026-12-20 | Stack: TypeScript, esbuild, Vitest y Wrangler; sin frameworks en el cliente | Dependencias mínimas |
| 2026-12-20 | Una sola URL por partida y pantalla inicial para elegir el nombre, en lugar de un enlace secreto por puesto | Hugo: más sencillo de repartir. Se confía en que nadie elija el nombre de otro |
| 2026-12-20 | Dominio: `cherrykite.com/agi`, con el mismo método que `micros` (rutas del Worker en `wrangler.jsonc`, despliegue local con Wrangler, sin CI) | Decisión de Hugo: reutilizar su dominio y su forma de desplegar |
| 2026-12-20 | Todo el juego vive bajo `/agi` también en local, con los estáticos en `public/agi/` | Mismas URLs en local y en producción; ninguna ruta suelta en la raíz del dominio compartido |
