# Dos repositorios: uno privado para trabajar y uno público para mostrar

*26‑dic‑2026, a pedido del autor.*

| | **RunScooter-Privado** | **RunRunZero** (público) |
|---|---|---|
| Para qué | Trabajar, planear y auditar | Que la gente juegue y descargue |
| Tiene | Todo, con su historia completa | El juego compilado, la página, las versiones, lo legal, la seguridad y la publicación |
| Publica | No: sus flujos de publicación están apagados | Sí: web, APK y programas de PC |
| Secrets de firma | No los necesita | `FIRMA_ORBE` y `FIRMA_ORIGINAL` |

> **Orden decidido por el autor (26‑dic): primero la auditoría completa, después la mudanza.** El privado todavía no existe.

## Pasos
1. **La auditoría** se hace en RunRunZero (`docs/PROMPT-AUDITORIA.md`).
2. **Copia completa al privado.** No toca nada del público.
3. **Limpiar el público:** sacar de `main` el código fuente, los planes, la historia por escribir y lo heredado de otros proyectos. **Espera el sí del autor**, porque cambia lo que ve todo el mundo y cómo se arman los programas de PC. Antes hay que:
   - hacer que `pc.yml` arme los programas con el juego ya compilado;
   - hacer que Motor City importe Run Scooter desde el repositorio privado;
   - avisar a las otras sesiones que escriben aquí.

## Lo que hay que saber
- **Los enlaces no cambian.** La página, las APK y las descargas siguen en RunRunZero.
- **Lo que ya fue público sigue en la historia de RunRunZero.** No se borra: esa historia con fechas es prueba de autoría. Lo nuevo sí queda reservado.
- **El juego web se puede leer siempre.** Todo juego de navegador entrega su código a quien lo abre. Lo que de verdad lo protege es el derecho de autor.
- **Las llaves nunca van a ninguno de los dos** sin cifrar.
