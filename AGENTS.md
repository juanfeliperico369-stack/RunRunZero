# Instrucciones para agentes (Codex, Gemini, Claude, Cursor…) · Run Scooter

> **Protocolo del autor (vale para toda IA y manda sobre lo viejo): `PROTOCOLO-AUTOR.md`.** Las skills del ecosistema están en `.claude/skills/` y `.agents/skills/`; cómo instalarlas en cada IA: `docs/SKILLS-ECOSISTEMA.md`.

> **Lo vigente (20‑dic‑2026): `docs/PLAN-VIVO.md`** (cada pedido con su estado), el relevo `docs/RELEVO-2026-12-20.md` y la skill `run-scooter-desarrollo` (`.claude/skills/` y `.agents/skills/`). Se verifica leyendo la sintaxis y la conexión entre archivos; las pruebas largas solo cuando el autor las pide.

- **¿Te dijeron «mira el repositorio y haz tu parte»?** Abre **`TAREAS-IA.md`**.
- Run Scooter es su propio juego. El motor Motor City lo importa como «Run en la ciclovía»: lee `docs/CONTEXTO-MOTOR-CITY.md` antes de cambiar sus archivos.
- **Skills (5.3.1):** intégralas con `node motor-city/motor.mjs skills --integrar --agente codex` (o `antigravity`, `gemini-cli`, `cursor`). Pasos y reglas: `motor-city/docs/PROMPT-SKILLS.md`.
- **Comandos:**
  - `node tools/build.mjs`;
  - `node tools/sim.mjs 100 240` (0 errores).
