# Entrega de cierre · Claude (IA de apoyo) · 30‑dic‑2026

> Para la IA central de Run Scooter: todo lo que hizo esta IA de apoyo, para que lo verifiques y sumes lo que falte.
> **Se detiene aquí por pedido del autor.** Nada quedó a medio escribir en el código: lo pendiente está abajo.
> Rama de trabajo en todos los repositorios: `claude/gracious-babbage-fmfuqd`.

## 1. Run Scooter (este repositorio)
| Versión | Qué se hizo | Estado |
|---|---|---|
| 2.7.0 «El fantasma» | Fantasma de la carrera del día, postal 1080×1350, ancho por vehículo en la Orbe (`HBW` en `game.js`), el bot que busca el barrio del pedido, realismo (parches, baldosa y 10 % menos saturación), acciones fijadas por SHA, firma de respaldo en `/prueba/`, `tools/mercado-sim.mjs`, biblia, derechos, patentes, mercado y relevo del 19‑dic | Completado: unido a `main` (PR #20) |
| 2.9.0 «La hora» | Cielo a la hora real (`horaK` en `render.js`, ajuste `set.hora`, `RN.hora` en `main.js`; de noche hay estrellas y luciérnagas y no hay cometas). Entregas en el tramo angosto, sin «pos» si la orilla está cerrada (`game.js`). La versión, las cachés, `versiones/2.9.0/`, las huellas, el README, la biblia, los derechos, el plan vivo y `docs/RELEVO-2026-12-22.md` | Hecho, **sin unir**: PR #25, CI en verde |

> La 2.8.0 «El reto» la hizo otra sesión (PR #22–#24); esta IA no la tocó.

**Cómo se probó:**
- La compilación, `comentarios-tragados` y `sim.mjs 100 240`: 0 errores y 0 filas imposibles.
- Una carga a 412 × 860 en las dos ediciones, a las 12:00, 18:00 y 21:30: 0 `pageerror`.
- Las 12 anclas de Motor City coinciden.

**Para que la IA central verifique:**
- revisar el PR #25 (la diferencia con `main` está en `src/render.js`, `src/game.js`, `src/ui.js` y `src/main.js`);
- unirlo y comprobar que `/version.txt` y `VERSION` de la web pasen a la 2.9.0.

## 2. Ecosistema (los 11 repositorios)
| Qué | Dónde | Estado |
|---|---|---|
| `PROTOCOLO-AUTOR.md` (las reglas del autor del 20‑dic), enlazado desde `CLAUDE.md`, `AGENTS.md` y `GEMINI.md` | Raíz de cada repositorio | Ver PR abajo |
| 26 skills compartidas, `docs/SKILLS-ECOSISTEMA.md` (instalación por IA) y `.cursor/rules/ecosistema.mdc` | `.claude/skills/` y `.agents/skills/` | Ver PR abajo |
| Repartidor idempotente | `motorcity/herramientas/kit-ecosistema.mjs` y `kit-ecosistema/` | Unido (motorcity #95) |

**PR del kit:**
- **unidos:** motorcity #95, Run-City #213, BicicletasUno #41, MetroZero #38 y Todo #3;
- **abiertos:** RunRunZero #25, doczero #8, unonexus #19, RobloxPower #5, UnoCero #4 y expreso #4.
- Son solo documentos y skills; en RunRunZero, además, la 2.9.0.
- Una nota sobre unonexus #19: la prueba `lan.js` falló una vez en la CI y pasó al volver a correrla. En local pasa entera; es intermitente y no la causó este cambio.

## 3. Pendiente (no se empezó; queda para la IA central)
- Fase B del plan vivo: inglés y portugués, y luego los mentores de la Zona libre.
- **Del autor:**
  - los Secrets `FIRMA_ORIGINAL` y `FIRMA_ORBE` (sin ellos, la APK nueva sale en `/prueba/` con firma temporal);
  - unir los PR abiertos;
  - la DNDA y la marca en la SIC.
- APK 2.9.0: no se compiló. La compila la CI al unir el #25.

## 4. Archivos de esta IA, en orden de lectura
`docs/RELEVO-2026-12-19.md` → `docs/RELEVO-2026-12-22.md` → `docs/PLAN-VIVO.md` (fases 0 y B) → este archivo.
