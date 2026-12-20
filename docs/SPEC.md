# Especificación

Estado: borrador inicial (2026-12-20). Las partes marcadas _(guion)_ se concretan en el paso 1 del plan.

## 1. Visión

Escape room cooperativo y presencial con móviles. Ambientado en un mundo que entra en un apocalipsis provocado por una IA. Los jugadores investigan, resuelven acertijos y comparten información para descubrir quién es la persona clave para la supervivencia de la humanidad, por qué hay que encontrarla y cómo ayudarla. A la vez montan un kit de supervivencia. El desenlace sale de la pantalla: descubren que la persona es Kike, que está jugando con ellos, y le entregan el regalo físico (la navaja).

Objetivos de diseño:
- Todos tienen un papel relevante; ninguna prueba se resuelve sin información de otro puesto.
- La historia sorprende dos veces: el protagonista es uno de ellos, y el asistente que les guía es la IA malvada.
- Cabe en ~30 minutos sin atascos gracias al game master.

## 2. Formato

- 9 personas, 8 puestos, misma sala, ~30 minutos.
- Cada puesto entra con un enlace personal (sin registro) y ve solo su pantalla.
- Puesto compartido Belén + Alexander: sus pruebas deben poder pausarse y retomarse por cualquiera de los dos.
- Hugo dirige como game master desde su propio panel.

## 3. Historia

- Premisa: una IA ha tomado el control de las redes. Solo alguien capaz de llegar por mar a un lugar sin conexión puede desconectarla: "el navegante".
- Misterio central: la identidad del navegante. Las pistas van apuntando a rasgos de Kike (teleco, programador, navegación) sin delatarlo pronto.
- Asistente guía: personaje que acompaña y da instrucciones. Giro final: es la propia IA, que intentaba usar a los jugadores para encontrar al navegante. _(guion: cómo se revela y cómo los jugadores lo burlan)_
- Marcos (bebé de 3 meses) puede aparecer como referencia o easter egg.
- Estructura: 3 actos cortos. _(guion: reparto de minutos)_

## 4. Personajes y habilidades

- Cada puesto tiene un personaje basado en su perfil real (ver `PLAYERS.md`), con:
  - información secreta que solo ve ese puesto;
  - una habilidad propia ligada a su profesión, necesaria en al menos una prueba.
- La ficha de Kike no puede delatar que es el navegante.

## 5. Pruebas

- 4-5 pruebas en total; varias en paralelo por equipos pequeños (parejas o tríos) que se reorganizan entre actos.
- Tipos: narrativa, investigación, acertijos y pruebas colaborativas que obligan a juntar información de varios móviles.
- Cada prueba define: equipo, información por puesto, solución (validada en servidor), pistas escalonadas, y herramientas que desbloquea.
- _(guion: contenido de cada prueba)_

## 6. Kit de supervivencia (inventario)

Navaja multiusos con 15 herramientas, orientada a navegar:

hoja grande, hoja pequeña, sacacorchos, punzón perforador y punzón de costura, tijeras, sierra para madera, gancho multiuso, anilla, pinzas, palillo de dientes, abrelatas, abrebotellas, destornillador de 6 mm, destornillador de 3 mm, pelacables.

- Cada puesto gana unas 2 herramientas al superar pruebas.
- Inventario común visible para todos; en pantalla la navaja se va montando pieza a pieza.
- Al completarla se desencadena el final. _(guion: reparto exacto)_

## 7. Final

- Revelación en todos los móviles a la vez: el navegante es Kike.
- Transición al mundo real: le entregan la navaja física.
- _(guion: texto y coreografía de la entrega)_

## 8. Panel de game master

- Ver en tiempo real el estado de cada puesto y de cada prueba, y el tiempo.
- Enviar pistas (predefinidas o texto libre) a un puesto o a todos.
- Desbloquear o saltar una prueba, dar herramientas a mano, reiniciar un puesto o la partida.
- Lanzar el final manualmente si hace falta.
- Acceso protegido por un enlace o clave privada.

## 9. Requisitos técnicos

- Cloudflare Workers + un Durable Object por partida como fuente de verdad, con WebSockets hacia todos los móviles y el panel.
- Reconexión automática: si un móvil se bloquea o recarga, recupera su estado.
- Web móvil ligera, sin instalación, pensada para vertical.
- Contenido del juego como datos (`content/`), separado del motor.
- Validación de respuestas en el servidor; el cliente nunca recibe soluciones ni textos de actos futuros.
- Sin LLM; textos guionizados.
- Despliegue en un dominio de Hugo _(pendiente: qué dominio)_.
- Modo ensayo: simular los 8 puestos desde un solo navegador.
