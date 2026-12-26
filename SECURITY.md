# Seguridad · Run Scooter

> Revisado el 15‑dic‑2026 por el Claude central y reforzado el **17‑dic‑2026 (versión 2.6.0)** a pedido del autor
> («crea una buena seguridad y no lo dejes con fugas de seguridad a nada»). Revisado otra vez el **19‑dic‑2026 (versión 2.7.0)**.

## Lo propio de este repositorio
- **Solo `main` publica**, y el token de `publicar.yml` es de solo lectura, salvo en el trabajo que sube a `gh-pages`.
- **Todas las acciones de GitHub están fijadas a un commit** (SHA de 40 caracteres). Dependabot (`.github/dependabot.yml`)
  avisa cuando hay versión nueva.
  - En la 2.7 se subieron a las versiones que propuso Dependabot (PR #11 a #15): `checkout` v7.0.1, `setup-node` v7.2.0,
    `setup-java` v6.3.0, `upload-artifact` v7.0.2 y `download-artifact` v8.0.2. Cada SHA se comprobó contra la etiqueta del
    repositorio oficial con `git ls-remote`. Las de antes corrían sobre Node 20, que GitHub retiró. Esos PR quedan sobrando y
    se pueden cerrar.
- **Las ramas y los PR pasan pruebas sin secretos** (`pruebas.yml`, token de solo lectura, nunca `pull_request_target`):
  - la web publicada sale exactamente de `src/`;
  - el bot de lógica da 0 errores;
  - no hay llaves ni tokens en el código.
- **Un solo juego, una firma** (desde la 3.3.0). La llave de la antigua Edición Orbe queda guardada, sin uso:

  | Juego | App | Llave |
  |---|---|---|
  | Run Scooter | `com.juanfeliperico.runscooter` | `firma/runscooter-original.jks.enc` |
  | Orbe (retirada) | `com.juanfeliperico.runscooter.orbe` | `firma/runscooter-orbe.jks.enc` |

  - Las llaves son RSA 4096 y están **cifradas** con AES‑256 (PBKDF2, 600 000 iteraciones).
  - La frase vive solo en el Secret `FIRMA_ORIGINAL` y en la copia privada del autor.
  - Si falta el Secret, el flujo firma con una llave temporal y lo avisa. **Desde la 2.7 una APK con firma temporal nunca
    reemplaza la descarga principal**, porque no actualizaría la app ya instalada: la descarga principal es la APK de
    `versiones/<versión>/` firmada por el autor o, si no la hay, la última firmada con la llave estable; la nueva queda en
    `/prueba/` y `firma.txt` del sitio dice cuál es cuál.
  - **La 3.2.0 se firmó a mano** con las llaves nuevas y quedó en `versiones/3.2.0/` (26‑dic‑2026). Para que las siguientes
    salgan firmadas solas, el autor crea el Secret `FIRMA_ORIGINAL` (paso 1 de abajo).
- **Llaves nuevas desde el 26‑dic‑2026**, a pedido del autor. Las frases de antes ya no sirven. Una APK firmada con las llaves
  anteriores (hasta la 2.6.0) no se actualiza sola: hay que exportar la partida, desinstalar e instalar la nueva.
- **Huellas de los certificados** (para comprobar una APK con `apksigner verify --print-certs`):
  - Original: `00:94:63:4A:88:21:74:35:29:74:FB:16:B9:50:B4:4D:97:17:B8:47:FB:3F:39:F0:3D:52:AA:7D:2F:5D:C2:0C`
    (hasta la 2.6.0: `09:3B:36:E3:E5:96:81:4C:81:BE:EC:52:38:B6:1C:6B:0D:79:9A:9D:A3:B7:71:B9:83:86:85:8F:73:84:76:44`)
  - Orbe: `D5:45:6F:70:4D:E0:7A:27:02:B0:48:71:28:04:48:8E:CC:D5:1B:EA:25:9A:EE:A4:12:52:56:04:9B:75:95:A2`
    (hasta la 2.6.0: `C8:47:FE:0B:BD:08:F0:DA:52:92:D7:10:36:16:FB:55:2D:C7:0B:8A:AF:C9:AC:6B:A8:DA:72:7D:D9:9C:08:6A`)
- **La APK sale en modo publicación**:
  - no es depurable;
  - no permite tráfico sin cifrar;
  - no tiene depuración remota del WebView;
  - las dependencias de Capacitor están en versiones exactas.
- **La web tiene una política CSP** con la huella sha256 de su único script:
  - no puede cargar ni ejecutar nada de otro sitio;
  - no puede enviar formularios ni cambiar su `base`.
- **Importar partida** valida el tamaño (2 MB), descarta las claves `__proto__`, `constructor` y `prototype` y solo acepta
  campos conocidos.
  - El **fantasma** (2.7) se guarda como texto de números y se vuelve a validar al leerlo: tamaño máximo, solo números finitos
    y valores acotados. Un fantasma dañado o malicioso simplemente no aparece (probado en Chromium).
  - La **postal** (2.7) se dibuja en un lienzo local, sin internet y sin datos personales.
- **La caché sin conexión** solo guarda los archivos del juego, nunca páginas de `/versiones/`. La de la antigua Orbe se borra sola.

## Cómo avisar una falla de seguridad
- **No abras un issue público** con el detalle de una falla.
- Usa **«Report a vulnerability»** en la pestaña *Security* del repositorio (se activa en el paso 4 de abajo).
  - Mientras no esté activo, abre un issue que diga solo «tengo una falla de seguridad que reportar», sin detalles, y el
    titular te contacta.
- Se responde en 7 días. Lo que se arregle se cuenta en la bitácora del repositorio cuando ya esté publicado.

## Lo que ya está (comprobado el 17‑dic‑2026)
- **Ninguna llave, token ni contraseña en el código.** Se buscó en todo lo que sigue el repositorio:
  - llaves privadas;
  - tokens de GitHub, de Google y de otras nubes;
  - contraseñas de firma;
  - archivos `.jks`, `.keystore`, `.p12`, `.pem` y `.env`.

  Las únicas llaves están cifradas (`*.jks.enc`).
- GitHub tiene activos el **escaneo de secretos** y la **protección al subir** (*push protection*).
- `.gitignore` bloquea llaves, contraseñas, configuraciones locales y la carpeta `entrega/`: nunca entran al repositorio.
- Ningún flujo de GitHub Actions usa `pull_request_target`. Los PR de forks no reciben secretos.
- El juego no tiene servidores ni cuentas, no recoge datos personales y guarda la partida solo en el aparato.

## Lo que solo el titular puede hacer (la sesión de Claude no tiene permiso de cambiar los ajustes)
En github.com, en este repositorio:
1. **Firmas estables.** En *Settings → Secrets and variables → Actions → New repository secret*, crea dos Secrets:
   - `FIRMA_ORIGINAL`, con la línea del archivo privado `CLAVES-SECRETAS.txt` que entregó Claude;
   - `FIRMA_ORBE`, con la otra línea de ese archivo.

   Desde ahí cada APK sale firmada con su llave de siempre. Guarda ese archivo y las llaves `.jks` fuera del repositorio, en
   dos lugares, por ejemplo un USB y tu gestor de contraseñas. **Si se pierden, la app no se puede actualizar nunca más con
   la misma firma.**
2. *Settings → Actions → General*:
   - en *Approval for running fork pull request workflows from contributors*, elige **«Require approval for all external
     contributors»**;
   - en *Workflow permissions*, elige **«Read repository contents and packages permissions»**. Los flujos que publican piden
     su permiso de escritura en el archivo.
3. *Settings → General → Pull Requests* → **«Automatically delete head branches»**.
4. *Settings → Code security* → **Dependabot alerts**, **Dependabot security updates** y **Private vulnerability reporting**.
5. *Settings → Rules → Rulesets*. Para `main`:
   - exigir PR y la prueba «pruebas» en verde;
   - bloquear el push forzado y el borrado.
6. **Tu correo.** El correo personal aparece en commits viejos y públicos; no se reescribe la historia.
   - En *github.com/settings/emails* activa **«Keep my email addresses private»** y **«Block command line pushes that expose
     my email»**.
   - Configura git con la dirección `@users.noreply.github.com` que te da esa página.
7. La verificación en dos pasos (mejor con *passkey*) en GitHub, Google Play Console y el correo de la cuenta.

## Reglas para quien trabaje aquí (personas e IA)
- **Nunca** subas una llave sin cifrar, una contraseña, un token ni un `.env`.
  - Si pasa, avisa en el acto: se cambia la llave.
  - Borrar el commit no basta, y está prohibido reescribir la historia.
- Lo secreto va en *Secrets* de GitHub Actions, se usa por variable de entorno y nunca se imprime.
- Ningún flujo nuevo con `pull_request_target`, ni con permisos de escritura en flujos que corren en PR.
- Las acciones de terceros, fijadas a un commit (`uses: dueño/accion@<sha de 40 caracteres>`).
- El juego no carga nada de otros sitios ni recoge datos personales. Si agregas un script, `tools/build.mjs` recalcula la CSP;
  no agregues `<script>` ni `onclick=` sueltos.
- No escribas el correo ni datos personales del autor en archivos del repositorio.
