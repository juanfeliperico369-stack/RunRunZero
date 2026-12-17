# Entrega y peticiones vigentes · Run Scooter

Corte del 17 de diciembre de 2026. Rama de producto `main`, commit `08a061b6380730195c739dd32ff5a8eea90864f9`.

Arcade de reparto en la ciclovía de Orbe. La revista EMSAY convierte una carrera corta en una colección de páginas. Original y Orbe 2.6.0. Se conserva la edición histórica rotulada 2.5.1.

## Peticiones y criterios de cierre

- **Distribución inventariada.** 3 HTML entregados para uso local y 3 APK identificadas por paquete, versión, certificado y SHA-256. La comparación de firmas sirve para planear actualizaciones.
- **Pendiente de la sección.** Probar instalación y recuperación de progreso en dos celulares. Revisar controles de salto con pulgar. El fantasma de carrera, las colisiones por vehículo y la traducción quedan en la hoja de ruta.
- **Prueba con el titular.** 15 de 20 completan una entrega y 6 vuelven dentro de siete días antes de pagar adquisición.
- **Derechos antes de comercializar.** Confirmar procedencia de EMSAY, ilustraciones y audio. La versión histórica del APK declara internamente 1.0; identificar por firma y huella.

## Cómo continuar

Asume la sección de Run Scooter en https://github.com/juanfeliperico369-stack/RunRunZero. Trabaja desde la rama main; el corte de entrega es 08a061b6380730195c739dd32ff5a8eea90864f9. Comprueba primero si cambió HEAD y revisa las PR y peticiones nuevas. Lee docs/proyecto/BIBLIA.md, docs/RELEVO-2026-12-17.md, docs/legal/DERECHOS-DE-AUTOR.md. Original y Orbe 2.6.0. Se conserva la edición histórica rotulada 2.5.1.

El objetivo jugable o de uso es el siguiente. Elegir vehículo, leer la vía, esquivar, repartir y gastar lo ganado en progresión. Orbe añade destino y decisiones en esquinas. La implementación está organizada así. src/engine.js, data.js, story.js y game.js forman la simulación. tools/build.mjs produce web/; las dos ediciones guardan por separado.

Tu primer encargo es reproducir la distribución entregada y resolver la primera tarea comprobable de esta lista. Probar instalación y recuperación de progreso en dos celulares. Revisar controles de salto con pulgar. El fantasma de carrera, las colisiones por vehículo y la traducción quedan en la hoja de ruta. Usa estos puntos de entrada según la rama: node tools/build.mjs; node tools/sim.mjs 100 240. Registra dispositivo, versión, pasos y resultado observado. Conserva las partidas y la compatibilidad de la edición original. Confirmar procedencia de EMSAY, ilustraciones y audio. La versión histórica del APK declara internamente 1.0; identificar por firma y huella.

Abre una rama pequeña y entrega por PR si modificas código. Concluye con el commit de base y el nuevo, diferencias de edición, prueba ejecutada, hallazgos y siguiente decisión del titular. Vincula los archivos o enlaces verificables. Una prueba en un navegador de escritorio no acredita una instalación en teléfono ni una publicación en tienda.

## Fuentes y distribución

- [docs/proyecto/BIBLIA.md](https://github.com/juanfeliperico369-stack/RunRunZero/blob/08a061b6380730195c739dd32ff5a8eea90864f9/docs/proyecto/BIBLIA.md)
- [docs/RELEVO-2026-12-17.md](https://github.com/juanfeliperico369-stack/RunRunZero/blob/08a061b6380730195c739dd32ff5a8eea90864f9/docs/RELEVO-2026-12-17.md)
- [docs/legal/DERECHOS-DE-AUTOR.md](https://github.com/juanfeliperico369-stack/RunRunZero/blob/08a061b6380730195c739dd32ff5a8eea90864f9/docs/legal/DERECHOS-DE-AUTOR.md)

- [Run Scooter](https://juanfeliperico369-stack.github.io/RunRunZero/)
- [Run Scooter · Orbe](https://juanfeliperico369-stack.github.io/RunRunZero/orbe/)
- [Run Scooter · versiones](https://juanfeliperico369-stack.github.io/RunRunZero/versiones/)
