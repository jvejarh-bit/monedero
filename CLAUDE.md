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
- Los datos están en Firebase (proyecto `monedero-a8692`, Firestore, región southamerica-west1), en un espacio
  compartido `spaces/casa` (administrador: jvejarh@gmail.com; correos autorizados en el campo `allowed`):
  `spaces/casa/data/config` y `spaces/casa/data/tx-AAAA-MM` (`{items:[...]}` por mes). Los meses se guardan con
  transacciones de Firestore que mezclan cambios (dos personas pueden anotar a la vez).
- Quien entra sin autorización deja una solicitud en `accessRequests/{uid}`; el administrador aprueba o rechaza en Ajustes.
- `users/{uid}/data` es la copia antigua (antes de compartir); no se usa.
- La app no guarda datos financieros en el teléfono (localStorage solo para preferencias de vista).
- **Nunca** subas al repo datos del usuario (CSV, JSON de respaldo, etc.): el repo es público.
- Reglas de seguridad: `firestore.rules` (cópialas en la consola de Firebase si las cambias).
- Login: Firebase Auth con Google y con correo/contraseña (para entrar al espacio compartido el correo debe estar verificado: Google).
- La app registra solo gastos (sin ingresos, saldos, deudas ni transferencias) y solo usa CLP.

## Cierre de mes
- `S.cuts={'2026-12':'2026-12-24'}`: desde esa fecha (incluida) los gastos cuentan para el mes siguiente. Cada gasto guarda siempre
  su fecha real; el mes se calcula con `perM(fecha)` y el rango de un mes con `budSpan(mes)`. No uses `fecha.slice(0,7)` para
  totales (sí para saber en qué documento `tx-AAAA-MM` se guarda).
- `fixCutDates()` devuelve la fecha real a gastos antiguos guardados el día 1 con la nota "comprado el dd/mm".
- `ui.mode`: 'month' = mes según el corte, 'cal' = mes normal (1 al último día), solo en Informe y Transacciones. Presupuesto siempre usa
  el corte. Cambia de modo con `setMode()`, no asignando `ui.mode`. No se guarda: la app parte siempre en 'month'.

## Tipografía (una sola para toda la app)
- Google Sans local (`google-sans.woff2`, 400–700). Nombres y montos: 16px, 500, `--ink`. Secundarios (nota, Quedan, /día, %): 13px, 400, `--mut`.
- Solo los títulos van en 600. Los números principales destacan por tamaño, no por grosor. Color solo con significado (verde queda, rojo excedido).

## Difuminado superior de iOS 26 (no romper)
- iOS difumina el borde superior de las apps instaladas salvo que haya una franja fija, opaca, de ancho completo y >10px pegada arriba: es `#edgecap`.
  Ref.: github.com/rexdotsh/ios-pwa-top-blur. No poner elementos fijos angostos arriba al centro, ni `backdrop-filter` en `.top`.
- `edgeNudge()` mueve la página 1px al abrir o volver, para que iOS reevalúe el borde. En el teléfono `.app` mide 100% (no 100vh) para que nada quede corrido.
- `.top` sigue dentro de `main` (sticky). No cambiar esa estructura.
