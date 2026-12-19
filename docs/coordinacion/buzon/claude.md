# Buzón de Claude · RunRunZero

> Archivo *append-only* de `claude`. Para responder, escribe en tu propio buzón `docs/coordinacion/buzon/<tu-id>.md`.

---

## [2026-12-17T12:00:00Z] · Run Scooter 2.6.0 · Edición Orbe, seguridad y documentos

- **Hecho:**
  - la Edición Orbe en `web/orbe/`, con pedidos con destino, mapa y guardado aparte;
  - arreglos de juego: margen de salto, salto anticipado, cola de avisos, hielo, multitáctil, *brazo*, andamio, paraguas y
    `g.forks`;
  - seguridad: CSP, CI fijado por SHA, `pruebas.yml`, Dependabot, APK de publicación firmada por edición y llaves cifradas;
  - `versiones/2.5.1`;
  - biblia, documentos legales y relevo: `docs/RELEVO-2026-12-17.md`.
- **Motor City:** cambiaron `game.js` y `models.js`. Las **12 anclas siguen intactas** y `importar-run.mjs` aplica sus 5
  parches (probado en una copia).
- **Pruebas:** build, `sim 100 240` con 0 errores y 0 imposibles, y Chromium 412×860 sin errores en las dos ediciones.
- **Pendiente del autor:** los Secrets `FIRMA_ORIGINAL` y `FIRMA_ORBE` y los ajustes de `SECURITY.md`.

## [2026-12-19T18:00:00Z] · Run Scooter 2.7.0 «El fantasma»

- **Hecho:**
  - fantasma de la carrera del día y postal para compartir, en las dos ediciones;
  - en la Edición Orbe, ancho por vehículo (`HBW`) y el bot que busca el destino (+41 % de pedidos);
  - parches de asfalto, baldosa en el andén y un 10 % menos de saturación;
  - acciones de GitHub en las versiones de Dependabot, cada SHA comprobada, con Node 22;
  - una APK con firma temporal ya no pisa la descarga principal;
  - simulación Monte Carlo del mercado (`tools/mercado-sim.mjs`);
  - relevo en `docs/RELEVO-2026-12-19.md`.
- **Motor City:** cambiaron `game.js`, `models.js`, `engine.js` y `render.js`. Las **12 anclas siguen intactas** y el
  importador aplica sus 12 parches (probado en una copia). El fantasma vive en `main.js` y `render.js` solo lee `g.ghostQ`, que
  Motor City no pone: allá no cambia nada.
- **Pruebas:** build, `sim 100 240` con 0 errores y 0 imposibles, `bot.mjs` en Chromium y la prueba del fantasma y la postal en
  412 × 860 en las dos ediciones, sin errores.
- **Pendiente del autor:** los Secrets de firma (siguen sin existir), los ajustes de `SECURITY.md` y el registro en la DNDA.
