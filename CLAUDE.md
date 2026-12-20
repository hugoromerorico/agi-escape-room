# Normas del proyecto

- Idioma: todo el contenido del juego y la documentación en español.
- La fuente de verdad del diseño está en `docs/`. Antes de empezar cualquier paso, lee `docs/SPEC.md`, `docs/PLAN.md` y `docs/DECISIONS.md`.
- Cuando cambie una característica, actualiza `docs/SPEC.md` en el mismo PR. Cada decisión nueva va a `docs/DECISIONS.md` con fecha.
- Al terminar un paso, marca su estado en `docs/PLAN.md` y enlaza el PR.
- El guion (textos, pruebas, soluciones, reparto de herramientas) debe vivir como datos (JSON/TS en `content/`), separado del motor, para poder cambiar la historia sin tocar código.
- Nada en el cliente debe revelar soluciones ni el giro final antes de tiempo: la validación de respuestas se hace en el servidor.
- Sin LLM: el asistente usa textos guionizados.
- Mantener dependencias mínimas; preferir TypeScript, sin frameworks pesados en el cliente.
- Tests para la lógica de estado de la partida (máquina de estados, validación de respuestas, reparto de herramientas).
- Commits: Conventional Commits `tipo(ámbito): resumen`. Tipos: feat, fix, refactor, style, docs, test, chore, build. Resumen en inglés, imperativo, menos de 72 caracteres. Cuerpo solo si el motivo no es obvio.
- Un commit por grupo lógico. Prepara solo los archivos de ese grupo. Deja fuera `.env*` y secretos.
- Commit en la rama actual. Crea una rama nueva solo si te lo pido, con nombre `tipo/resumen-corto` (p. ej. `feat/side-panel`).
- Push con `git push -u origin HEAD`. Si no hay remoto o el push falla, informa el error y para.
- Sin atribución en commits, ramas y PRs: ni trailers Co-Authored-By, ni «Generated with ...», ni enlaces de sesión, ni Claude, Anthropic o la herramienta de IA, ni emoji de robot o pie de herramienta.
- PR: título y descripción cortos y llanos, sobre el cambio.
