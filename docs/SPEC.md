# Especificación

Estado: guion v1.2 y motor v1 (2026-12-20). El detalle de historia, fichas, pruebas, soluciones y reparto está en [`GUION.md`](GUION.md) y, como datos, en [`content/desconexion.ts`](../content/desconexion.ts); aquí solo las reglas que afectan al motor.

Título del juego: **Desconexión**.

## 1. Visión

Escape room cooperativo y presencial con móviles. Ambientado en un mundo que entra en un apocalipsis provocado por una IA. Los jugadores investigan, resuelven acertijos y comparten información para descubrir quién es la persona clave para la supervivencia de la humanidad, por qué hay que encontrarla y cómo ayudarla. A la vez montan un kit de supervivencia. El desenlace sale de la pantalla: descubren que la persona es Kike, que está jugando con ellos, y le entregan el regalo físico (la navaja).

Objetivos de diseño:
- Todos tienen un papel relevante; ninguna prueba se resuelve sin información de otro puesto.
- La historia sorprende dos veces: el protagonista es uno de ellos, y el asistente que les guía es la IA malvada.
- Cabe en ~30 minutos sin atascos gracias al game master.

Pilares de diseño (filtro para cada prueba): **colaboración asimétrica**, **falsa seguridad** y **transición a la realidad**. Nunca hay derrota: las cuentas atrás son dramáticas y el GM puede alargarlas.

## 2. Formato

- 9 personas, 8 puestos, misma sala, ~30 minutos.
- Todos abren la misma URL de la partida (sin registro), eligen su nombre en la pantalla inicial y pasan a su pantalla personal, que solo muestra lo suyo. Al recargar siguen en su puesto; desde la ficha pueden cambiar de nombre si se equivocan.
- Puesto compartido Belén + Alexander: sus pruebas deben poder pausarse y retomarse por cualquiera de los dos.
- Hugo dirige como game master desde su propio panel.

## 3. Historia

- Premisa: una IA ha tomado el control de las redes. La resistencia escondió las piezas de un kit. Al empezar no se dice para quién es.
- Misterio central: en el acto 2 descubren un barco y una isla sin red a la que "solo el navegante llegará"; en el acto 3 votan quién de ellos es el navegante. La palabra "navegante" no aparece hasta el final del acto 2.
- La IA se llama **OMNIA**. El interruptor está en el **Faro de Isla Muda**, sin cobertura.
- Asistente guía: **VERA** ("verdadera"). Ningún nombre ni texto la relaciona directamente con OMNIA. Giro: al cerrarse la votación con Kike, VERA se revela como OMNIA: el voto era lo único que no sabía. Entra "el farero" (la resistencia real) y los jugadores la apagan con la palabra **MARCOS**, el único de la sala del que la IA no tiene datos.
- Cadena secreta del giro: cada puesto salvo Kike recibe una señal ambigua de que VERA no es de fiar (ver `GUION.md` §8).
- Identidad: **votación** en todos los móviles (los 8 puestos votan; mayoría de 5). Si la mayoría es otra persona, VERA responde con una frase guionizada y se repite.
- Marcos (bebé de 3 meses) puede aparecer como referencia o easter egg.
- Estructura: prólogo (2 min), acto 1 con P1 y P2 en paralelo (8 min), acto 2 con P3 y P4 en paralelo (9 min), acto 3 con P5 para todos (6 min), final (3 min). Equipos de 4 que se mezclan entre actos.

## 4. Personajes y habilidades

- Cada puesto tiene un personaje basado en su perfil real (ver `PLAYERS.md`), con:
  - información secreta que solo ve ese puesto;
  - una habilidad propia ligada a su profesión, necesaria en al menos una prueba.
- Habilidad = texto de ayuda siempre visible en su pantalla; información secreta = documentos por acto.
- La ficha de Kike no puede delatar que es el navegante: misma longitud que las demás, sin señal del giro ni nada de navegación.
- Ningún texto antes del final del acto 2 menciona navegar ni al navegante, y ninguno dice quién es.
- Puesto Belén + Alexander: información que se puede leer y retomar, sin tiempos de reacción.

## 5. Pruebas

- 4-5 pruebas en total; varias en paralelo por equipos pequeños (parejas o tríos) que se reorganizan entre actos.
- Tipos: narrativa, investigación, acertijos y pruebas colaborativas que obligan a juntar información de varios móviles.
- Cada prueba define: equipo, información por puesto, solución (validada en servidor), pistas escalonadas, y herramientas que desbloquea.
- Pruebas: P1 Invernadero, P2 Cámara acorazada, P3 Puerto, P4 Subasta, P5 Indicativo + Apagón.
- Respuestas normalizadas en el servidor (sin mayúsculas, tildes ni espacios); algunas tienen respuestas trampa con texto propio.
- Solo los puestos del equipo pueden enviar la respuesta de su prueba; los demás ven el título y el equipo, y ayudan hablando.
- Pistas automáticas a los 3, 5 y 7 minutos, o enviadas por el GM. Llegan solo al equipo de la prueba.
- **Llaves del kit:** algunos pasos exigen usar una herramienta del inventario (botón "usar") para mostrar un documento.
- **Votación:** P5a muestra la lista de presentes en cada móvil; el servidor cuenta los votos y solo muestra el resultado cuando han votado todos. Se puede cambiar el voto hasta entonces.
- **Pulsación simultánea:** el cierre de P5 exige que los 8 puestos pulsen en una ventana de 5 segundos. Si la primera pulsación caduca sin que lleguen todas, se borran y sale «Otra vez. Juntos.».
- **Elementos por puesto:** traducción automática que omite una frase (Belén + Alexander), letra pequeña legible solo para Guille, color exacto de los logos visible solo para Elba, Morse por parpadeo y vibración para Kike.
- Si un equipo termina antes, se le invita a ayudar al otro.

## 6. Kit de supervivencia (inventario)

Navaja multiusos con 15 herramientas, orientada a navegar:

hoja grande, hoja pequeña, sacacorchos, punzón perforador y punzón de costura, tijeras, sierra para madera, gancho multiuso, anilla, pinzas, palillo de dientes, abrelatas, abrebotellas, destornillador de 6 mm, destornillador de 3 mm, pelacables.

- Cada puesto gana unas 2 herramientas al superar pruebas.
- Inventario común visible para todos; en pantalla la navaja se va montando pieza a pieza.
- 14 piezas se ganan en P1-P4 con un custodio cada una; la 15.ª (anilla) es de todos y aparece en el final. Reparto en `GUION.md` §6.

## 7. Final

- Revelación en todos los móviles a la vez: el navegante es Kike (lo eligen ellos al votar).
- Transición al mundo real: Hugo le da la navaja física.
- Al cortar el cable: negro, "OMNIA desconectada", aparece la anilla y la navaja se completa.
- Pantalla final igual para todos: navaja montada y licencia de navegante a nombre de Kike, con el resto como tripulación.
- Sin coreografía: Hugo le da la navaja física a Kike de forma natural.

## 8. Panel de game master

- Ver en tiempo real el estado de cada puesto y de cada prueba, y el tiempo.
- Enviar pistas (predefinidas o texto libre) a un puesto o a todos.
- Desbloquear o saltar una prueba, dar herramientas a mano, reiniciar un puesto o la partida.
- Lanzar el final manualmente si hace falta.
- Acceso protegido por un enlace o clave privada.

Implementado (paso 2) en `/gm`:
- Crear partida con la clave de GM; cada partida tiene un código y una URL para todos (copiar). También se puede abrir la pantalla de cualquier puesto.
- Puestos: conexión en directo, quién está listo, voto actual, reiniciar el móvil de un puesto.
- Pruebas: tiempo, solución, intentos de los jugadores, pistas enviadas y la siguiente; botones «Enviar pista» y «Resolver».
- Fases: empezar, avanzar, ir a cualquier fase (también al final), +1 min a la cuenta atrás, activar o desactivar las pistas automáticas.
- Votación: recuento en directo, cerrar la ronda o forzar un resultado (p. ej. lanzar el giro).
- Mensaje libre con la voz elegida (VERA, OMNIA, el farero, sistema) a todos o a un puesto.
- Kit: dar o quitar herramientas a mano.
- Modo ensayo: los 8 móviles en una rejilla dentro del panel.
- Reiniciar la partida (conserva la URL).

## 9. Requisitos técnicos

- Cloudflare Workers + un Durable Object por partida como fuente de verdad, con WebSockets hacia todos los móviles y el panel.
- Reconexión automática: si un móvil se bloquea o recarga, recupera su estado.
- Web móvil ligera, sin instalación, pensada para vertical.
- Contenido del juego como datos (`content/`), separado del motor.
- Validación de respuestas en el servidor; el cliente nunca recibe soluciones ni textos de actos futuros.
- Sin LLM; textos guionizados.
- Despliegue en `https://cherrykite.com/agi`, el dominio compartido de los proyectos de Hugo (mismo método que `micros`: rutas del Worker en `wrangler.jsonc` y despliegue desde su ordenador con Wrangler).
- Modo ensayo: simular los 8 puestos desde un solo navegador.

## 10. Motor (implementación)

- `content/desconexion.ts`: el guion como datos, tipado con `src/motor/tipos.ts`. Cambiar la historia = editar este archivo.
- `src/motor/`: lógica pura y probada (`partida.ts`: fases, respuestas, pistas, kit, votación, pulsación; `vistas.ts`: lo que ve cada puesto y el GM).
- `src/worker.ts`: Worker y Durable Object `Partida` (uno por partida, WebSockets con hibernación, alarmas para pistas y avances por tiempo).
- `src/cliente/`: web del jugador y panel de GM en TypeScript sin frameworks; se empaqueta en `public/agi/js` y nunca importa `content/`.
- Todo cuelga del prefijo `/agi` (`src/base.ts`), también en local; los estáticos están en `public/agi/`. Fuera de `/agi` el Worker no sirve nada (en local, `/` redirige a `/agi`).
- Rutas, bajo `/agi`: `/p/<partida>` elegir nombre, `/p/<partida>/<puesto>` jugador, `GET /api/partidas/<partida>` nombres de los puestos, `/gm` y `/gm/<partida>` panel, `POST /api/partidas` crear partida, `/api/partidas/<partida>/ws` WebSocket.
- Fases: narrativa (avanza cuando pulsan los 8 o el GM), pruebas (avanza sola al resolverse todas), votación y final. Una fase puede avanzar sola tras N segundos (el giro, a los 25 s) y tener cuenta atrás (el apagón, 3:00 desde que empieza).
- El servidor manda a cada puesto solo su vista: sus documentos, los textos de la fase actual y los mensajes dirigidos a él. Los documentos cerrados con una herramienta no viajan hasta que se abren. El CSS y el JS del cliente no contienen nombres de fases ni textos del guion.
- Pendiente para el paso 3: visuales (rueda de codones, banderas, jarrones), navaja que se monta, negro de 3 s y licencia de navegante del final.
