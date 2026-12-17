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
