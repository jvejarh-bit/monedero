# Monedero — instrucciones para Claude

App de finanzas personales (PWA) publicada con GitHub Pages en https://jvejarh-bit.github.io/monedero/
El dueño pide cambios en español; respóndele en español.

## Flujo para cada cambio
1. Edita directamente los archivos de este repo (la app vive en `index.html`, un solo archivo HTML+CSS+JS).
2. En `index.html`, actualiza `const BUILD='AAAAMMDDhhmmss'` con la fecha y hora actual: así los teléfonos detectan la versión nueva y se recargan solos al volver a la app.
3. Si cambias archivos cacheados distintos de index.html (íconos, lucide, manifest), sube `VERSION` en `sw.js`.
4. Prueba la página (sin errores en consola, también en ancho de celular ~390px).
5. `git commit` y `git push` a `main`. GitHub Pages publica en ~1 minuto; no hace falta nada más.

## Datos
- Los datos del usuario están en Firebase (proyecto `monedero-a8692`, Firestore, región southamerica-west1),
  en `users/{uid}/data/config` y `users/{uid}/data/tx-AAAA-MM` (`{items:[...]}` por mes).
- La app no guarda datos financieros en el teléfono (localStorage solo para preferencias de vista).
- **Nunca** subas al repo datos del usuario (CSV, JSON de respaldo, etc.): el repo es público.
- Reglas de seguridad: `firestore.rules` (cópialas en la consola de Firebase si las cambias).
- Login: Firebase Auth con Google y con correo/contraseña.
