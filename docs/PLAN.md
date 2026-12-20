# Plan

Cada paso se trabaja en un hilo propio. Al terminar un paso, actualiza su estado aquí y enlaza el PR.

| # | Paso | Entregable | Estado |
|---|---|---|---|
| 1 | Guion y diseño de juego | Documento con historia minuto a minuto, giro del asistente, ficha por puesto (información secreta y habilidad), pruebas con solución y pistas, reparto de las 15 herramientas. Volcar el resultado en `docs/SPEC.md` y en `content/` | Hecho: [`GUION.md`](GUION.md), [PR #1](https://github.com/hugoromerorico/agi-escape-room/pull/1). Faltan las anécdotas. El volcado a `content/` pasa al paso 2 |
| 2 | Motor en tiempo real y panel de game master | Worker + Durable Object por partida, web móvil con enlace por puesto, panel de GM | Pendiente |
| 3 | Pruebas, inventario y final | Acertijos implementados, navaja que se monta en pantalla, revelación final | Pendiente |
| 4 | Ensayo y despliegue | Partida simulada con 8 móviles, despliegue en el dominio, chuleta para el día | Pendiente |

## Pendientes abiertos

- Qué dominio usar.
- Fecha de la partida.
- Anécdotas y datos personales de cada jugador (ver `PLAYERS.md` y los huecos [ANÉCDOTA] de `GUION.md`).
- Nombre completo de Kike para aceptarlo como respuesta.
- Probar P1-P4 con un prototipo en papel (`GUION.md` §9).
