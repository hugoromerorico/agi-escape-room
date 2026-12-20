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

## Stack

Cloudflare Workers + Durable Objects (estado de cada partida y WebSockets), web móvil estática servida por el propio Worker, despliegue en un dominio de Hugo.

| Carpeta | Contenido |
|---|---|
| `content/` | El guion como datos (textos, documentos, soluciones, pistas, reparto) |
| `src/motor/` | Lógica de la partida y vistas filtradas por puesto |
| `src/worker.ts` | Worker y Durable Object de cada partida |
| `src/cliente/` | Web del jugador y panel de game master |
| `public/agi/` | HTML y CSS estáticos (se sirven bajo `/agi`) |
| `test/` | Tests de la lógica de partida |

## Uso

```sh
npm install
cp .dev.vars.example .dev.vars   # elige la clave de GM
npm run dev                      # http://localhost:8787/agi/gm
npm run check                    # tipos y tests
```

En el panel (`/agi/gm`) se crea una partida y sale una URL para todos: cada uno la abre y elige su nombre. «Modo ensayo» muestra los 8 móviles a la vez.

## Despliegue

Se publica en `https://cherrykite.com/agi`, igual que los productos de `micros`: las rutas `cherrykite.com/agi` y `cherrykite.com/agi/*` están en `wrangler.jsonc` y ganan al hub, que es dueño del resto del dominio. Se despliega desde el ordenador, sin CI.

Con [Task](https://taskfile.dev) (`brew install go-task`), como en micros:

```sh
task install                     # dependencias
task login                       # una vez, con la cuenta de Cloudflare de cherrykite.com
task secreto                     # una vez: guarda GM_CLAVE en Cloudflare
task deploy                      # tipos, tests, cliente y wrangler deploy
task logs                        # registros en directo
```

Panel: `https://cherrykite.com/agi/gm`.
