# Run Scooter · Patentes posibles (análisis)

> Análisis inicial del 17‑dic‑2026 para decidir si vale la pena patentar algo. **No es asesoría legal**: una patente exige un
> abogado o agente de patentes que redacte las reivindicaciones. Las tasas y los plazos se confirman en la SIC, la USPTO y la
> OMPI.

## 1. Resumen honesto
- **En Colombia y la Comunidad Andina, el software y las reglas de juego «como tales» no son patentables.** La Decisión 486 de
  2000, art. 15, excluye:
  - los programas de ordenador como tales;
  - los métodos para actividades intelectuales y juegos.
- **En Estados Unidos** se puede patentar un método implementado en computador solo si supera la prueba *Alice* (2014): debe
  aportar una mejora técnica concreta, no una idea abstracta. Hay patentes de mecánicas de videojuego, como el sistema
  «Némesis», US 10,926,179, concedida en 2021, pero son caras y difíciles.
- **En Europa** (EPO, art. 52) se exige un «efecto técnico» y **no hay periodo de gracia**. Como el juego es público desde el
  5‑nov‑2026, la novedad en Europa ya se perdió.
- **El periodo de gracia sigue abierto hasta el 5‑nov‑2027** en Colombia y la Comunidad Andina (Decisión 486, art. 17) y en
  Estados Unidos (35 U.S.C. §102(b)(1)). Hay un año desde la primera divulgación del propio inventor.
  - Si decides patentar, hay que **presentar antes de esa fecha**, y mejor mucho antes.
- **Recomendación:** la protección más rentable para Run Scooter es:
  1. el derecho de autor registrado;
  2. la marca;
  3. las llaves de firma.

  Las patentes solo valen la pena para una o dos ideas técnicas y si hay inversión o interés de licenciamiento. La sección 4
  tiene un camino barato para no perder la fecha.

## 2. Candidatos (de más a menos defendible)
Cada candidato describe el problema técnico, lo que hace Run Scooter y su posibilidad real.

### A. Generación procedural de obstáculos con garantía de solución según la física del vehículo
- **Problema técnico:** en un corredor sin fin generado al azar pueden salir filas imposibles. Eso pasa cuando la velocidad,
  la altura de salto y el tiempo de cambio de carril del vehículo no alcanzan.
- **Lo que hace Run Scooter** (`src/game.js`: `genRow` y validación; `tools/sim.mjs`):
  - calcula el espacio mínimo entre filas con la velocidad y la dificultad: `max(11, v·t)`;
  - reserva carriles libres por tramo (`resv`, `lf`) y repara la fila si queda sin salida;
  - comprueba con un bot de 100 partidas que no haya «filas imposibles» (hoy 0).
- **Posibilidad:** media‑baja en Estados Unidos y baja en Colombia. Habría que reivindicarlo como un método de generación en
  tiempo real con validación contra un modelo físico parametrizado por vehículo, y con reparación automática.

### B. Mundo curvo en GPU con física coherente en CPU
- **Problema técnico:** los corredores deforman el mundo en el *vertex shader* (curva y colinas) para dar sensación de
  horizonte. La física, que vive en la CPU, no «ve» esa deformación, y aparecen saltos, choques y aterrizajes que no
  coinciden con la imagen.
- **Lo que hace Run Scooter** (`src/engine.js`: uniformes `uBend`, `uHill` y `uH0`; `src/game.js`: `HILL`, `HILLD` y
  `groundAt`):
  - la misma función de colina alimenta el shader y el suelo físico;
  - la pendiente cambia la velocidad y la energía del personaje.
- **Posibilidad:** baja. Hay arte previo de motores de juego con curvatura de mundo; solo valdría si la combinación concreta
  da una mejora medible, como menos cálculo en teléfonos de gama baja.

### C. Esquinas con ramificación y regeneración del mundo por delante
- **Problema técnico:** permitir rutas a izquierda y derecha en un corredor sin fin sin generar ni guardar en memoria todas las
  ramas posibles.
- **Lo que hace Run Scooter** (`turnAt`):
  - al doblar, descarta lo generado después de la esquina;
  - reescribe la tabla de zonas;
  - regenera con semilla un tramo de calle (2 carriles o callejón de 1) hacia el barrio elegido, conservando el determinismo
    de la «Carrera del día».
- **Posibilidad:** baja. Es en buena parte una regla de diseño de juego; lo técnico (memoria constante y determinismo con
  semilla) tiene arte previo.

### D. Mecánicas de juego (no patentables en Colombia)
- El anillo de entrega perfecta.
- La capacidad física que define el aliento y el impulso.
- La policía por exceso de velocidad con vehículos eléctricos.
- Los pedidos con destino y el mapa de barrios (Edición Orbe).
- El fantasma de la carrera del día y la postal (2.7). Son ideas conocidas en los juegos de carreras: no hay novedad
  patentable. Su expresión (el código, el dibujo de la postal y los textos) sí queda protegida por derecho de autor.
- **Protección real:** derecho de autor sobre la expresión (código, textos, arte) y la marca. La idea suelta no se protege.

## 3. Cuánto cuesta (orden de magnitud, por confirmar)

| Paso | Dónde | Costo aproximado |
|---|---|---|
| Búsqueda de arte previo | Google Patents, Espacenet, SIC (gratis) | 0 (tu tiempo) o un abogado |
| Solicitud provisional en Estados Unidos (*provisional application*) | USPTO, entidad «micro» | ≈ 65 a 130 USD de tasa, más la redacción |
| Solicitud de patente en Colombia | SIC (descuentos para personas naturales y MiPyMEs) | Tasas en la tabla vigente de la SIC; un abogado suele cobrar varios millones de COP |
| PCT internacional (antes de 12 meses desde la primera solicitud) | OMPI | Varios miles de USD |
| Patente completa en Estados Unidos con abogado | USPTO | 8 000 a 20 000 USD o más |

## 4. Camino recomendado si quieres intentarlo
1. **Hasta marzo de 2027:** decide con un abogado si el candidato A vale la pena, revisando arte previo en Google Patents con
   «procedural generation solvable obstacles runner».
2. **Antes de julio de 2027** (mucho antes del 5‑nov‑2027): presenta una **solicitud provisional en Estados Unidos**, barata,
   con la descripción técnica de esta página ampliada. Eso fija la fecha por 12 meses.
3. **Dentro de esos 12 meses:** decide con datos (ingresos, inversionistas) si sigues con la PCT o la solicitud en Colombia, o
   si lo dejas caer sin más costo.
4. **Mientras tanto:**
   - no publiques más detalles técnicos nuevos de esas ideas sin haber presentado;
   - registra el derecho de autor y la marca, que son baratos y efectivos.

## 5. Otras protecciones de propiedad industrial
- **Marca** «Run Scooter» y logo: SIC, clases 9 y 41 (ver `DERECHOS-DE-AUTOR.md`, sección 6).
- **Diseño industrial:** la apariencia de los íconos o de la interfaz se puede proteger como diseño en algunos países (en
  Estados Unidos, *design patent* de interfaz gráfica). En Colombia, confirma con la SIC si aplica a interfaces.
- **Secreto empresarial:** las llaves de firma, las frases de `CLAVES-SECRETAS.txt` y los planes de negocio no se publican.
  Se protegen guardándolos en secreto, no registrándolos.

> **2.8.0:** el código de reto (la meta del día comprimida en 6 letras con su comprobación) es una técnica conocida de codificación. Por sí sola no es patentable; se protege como parte del software, con el derecho de autor.
