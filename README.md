# AGI escape-room

Escape room virtual cooperativo para 8 puestos (9 personas) jugado desde el móvil, en la misma sala, en unos 30 minutos. Un mundo entra en un apocalipsis provocado por una IA; los jugadores descubren poco a poco a quién tienen que salvar (Kike, que juega sin saberlo) y construyen entre todos un kit de supervivencia que en la vida real es una navaja multiusos.

> ⚠️ Repositorio privado: contiene la solución y el giro final. No compartir con los jugadores.

## Documentación

| Documento | Contenido |
|---|---|
| [docs/SPEC.md](docs/SPEC.md) | Especificación completa: experiencia, mecánicas, pantallas, game master, requisitos técnicos |
| [docs/GUION.md](docs/GUION.md) | Guion completo: historia, giro, fichas, pruebas con solución, herramientas. Contiene spoilers |
| [docs/PLAYERS.md](docs/PLAYERS.md) | Jugadores, puestos y material personal para los acertijos |
| [docs/PLAN.md](docs/PLAN.md) | Plan por pasos y estado de cada uno |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Registro de decisiones con fecha y motivo |
| [CLAUDE.md](CLAUDE.md) | Normas de trabajo para mantener el proyecto |

## Stack previsto

Cloudflare Workers + Durable Objects (estado de cada partida y WebSockets), web móvil estática servida por el propio Worker, despliegue en un dominio de Hugo.
