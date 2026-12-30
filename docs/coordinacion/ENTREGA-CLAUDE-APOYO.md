# Entrega de Claude (IA de apoyo) · para la IA central

> Cierre de esta IA de apoyo, a pedido del autor (estabilizar el proyecto). Lista breve de lo que hizo, con su estado, para
> que la IA central lo verifique y agregue lo que falte. Sin trabajo a medias pendiente en esta rama.

## Pedido del 17‑dic‑2026 · Run Scooter 2.6.0 (PR #10, #16 y #17, fusionados)

| Pedido | Qué se hizo | Estado |
|---|---|---|
| Dos versiones con firmas distintas | Edición Orbe en `web/orbe/`, appId `…runscooter.orbe`, llaves RSA 4096 cifradas en `firma/`. **Nota:** la 3.3 (otra IA) la juntó de nuevo en un solo juego; `orbe/` hoy redirige | Completado (luego fusionado por la central) |
| Pedidos con destino y mapa de Orbe | `newDest` y `pedido` en `game.js`, sesgo en esquinas, `UI.mapa` | Completado; revisar si sobrevivió a la fusión 3.3 |
| Arreglos de juego | Margen de salto (`P.coy`), salto anticipado (`P.jbuf`), truco a medias sin caída, avisos de hielo y arena, cola de avisos, multitáctil, perk *brazo*, letrero del andamio, paraguas, limpieza de `g.forks`, botones de 44 px | Completado |
| Seguridad | CSP con huella sha256 en `build.mjs`, importar validado, acciones fijadas por SHA, `pruebas.yml`, Dependabot, APK de publicación no depurable, cachés separadas, `SECURITY.md` | Completado |
| Versión anterior 2.5.1 | `versiones/2.5.1/` y `/versiones/` en Pages | Completado |
| APK y web entregadas | 2.6.0 Original y Orbe firmadas con las llaves estables (versionCode 20600) en `versiones/2.6.0/` | Completado |
| Biblia, patentes, derechos, reclamos, mercado | `docs/proyecto/BIBLIA.md`, `MERCADO-FUTURO-Y-LANZAMIENTO.md`, `docs/legal/*`, `tools/huellas.mjs` | Completado (varias cifras de mercado «por confirmar») |
| Relevo | `docs/RELEVO-2026-12-17.md`, buzón y `estado-claude.json` | Completado (el vigente ahora es el relevo del 25‑dic) |

## Lo que queda para la IA central o el autor
- **Autor:**
  - Secrets `FIRMA_ORIGINAL` y `FIRMA_ORBE` en GitHub, con el archivo privado `CLAVES-SECRETAS.txt`;
  - ajustes de GitHub de `SECURITY.md` (Actions, rulesets, Dependabot, reporte privado, correo privado);
  - registro en la DNDA y marca en la SIC. — No completado (fuera del alcance de una IA).
- **Central:**
  - confirmar que la fusión 3.3 conservó los arreglos de juego y la seguridad de arriba;
  - decidir el destino de la llave «Orbe» ahora que hay un solo juego;
  - cerrar o revisar los PR de Dependabot que suben de versión mayor. — Por verificar.
- **No hecho por esta IA:** realismo de `TAREAS-IA.md` (asfalto, andenes, árboles) y tutoriales opcionales. — No completado.
