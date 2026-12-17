# Llaves de firma (cifradas)

- `runscooter-original.jks.enc`: llave de la Edición Original (`com.juanfeliperico.runscooter`), alias `runscooter-original`.
- `runscooter-orbe.jks.enc`: llave de la Edición Orbe (`com.juanfeliperico.runscooter.orbe`), alias `runscooter-orbe`.

Las dos llaves son RSA 4096, válidas por unos 30 años. Están cifradas con AES‑256‑CBC (PBKDF2, 600 000 iteraciones), así que
sin la frase no sirven. La frase vive solo:
- en los Secrets `FIRMA_ORIGINAL` y `FIRMA_ORBE` de GitHub Actions;
- en la copia privada del autor.

La frase de cada llave es también la contraseña del almacén y de la llave.

Para descifrar a mano, sin escribir la frase en el historial:

```bash
read -rs CLAVE && export CLAVE
openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -in firma/runscooter-orbe.jks.enc -out /ruta/privada/orbe.jks -pass env:CLAVE
```

No subas nunca el `.jks` descifrado (el `.gitignore` lo bloquea). Las huellas de los certificados están en `SECURITY.md`.
