# 03 · Rendimiento

**No usé un celular real: estas cifras salen de Chrome sin tarjeta gráfica (SwiftShader) en una máquina virtual de 2 núcleos. Los FPS no predicen los de un teléfono.** Sirven para comparar ajustes entre sí.

Ventana 360×740, densidad 2, versión web, 15 s con el robot jugando.

| Freno de CPU | Calidad | FPS medio | 1 % peor |
|---|---|---|---|
| 1x | auto | 37,6 | 20,0 |
| 1x | alta | 10,2 | 8,6 |
| 1x | baja | 49,3 | 29,9 |
| 4x | auto | 30,2 | 12,5 |
| 4x | baja | 35,4 | 21,4 |
| 6x | auto | 27,4 | 10,9 |
| 6x | baja | 33,5 | 18,7 |

| Medida | Valor |
|---|---|
| Hasta ver el menú (servidor local) | 0,7–0,9 s (1x); 1,9–2,0 s (4x); 2,5–2,7 s (6x) |
| Triángulos | 48–58 mil (auto/baja); 129 mil (alta) |
| Llamadas de dibujo | 213–245 |
| Memoria JS | 20–32 MB; de 20,7 MB al empezar a 21,4 MB a los 10 minutos (modo Carrera del día) |
| Peso de la web | 1.415 KB en un archivo |

- **La calidad automática** baja hasta un lienzo de 288×592 (0,8 veces la resolución de pantalla): gana fluidez y se ve borroso. No puedo decir si decide bien en un celular.
- **Prueba de memoria de 10 minutos completa:** sin crecimiento preocupante (elementos de página de 615 a 633, guardado de 1.445 a 1.602 bytes, 0 errores). La prueba solo alcanzó a reiniciar una carrera.
- **Batería y calor:** no medidos.
- Con una conexión real, la primera carga dependerá de bajar 1,4 MB (menos comprimido). En la app no aplica.
