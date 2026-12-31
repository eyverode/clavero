<div align="center">
  <img src=".github/logo.svg" alt="Clavero" width="96">
  <h1>Clavero</h1>
  <p><strong>Todas las llaves, en una mano.</strong></p>
  <p>Contraseñas y códigos de dos pasos para Chrome, guardados en tu computador. Funciona sin cuenta. La copia cifrada en la nube, solo si la activas.</p>

  <p>
    <a href="https://github.com/eyverode/clavero/releases/latest"><img src="https://img.shields.io/github/v/release/eyverode/clavero?style=flat-square&color=b3132b" alt="Última versión"></a>
    <img src="https://img.shields.io/badge/platform-Chrome%20%7C%20Edge%20%7C%20Brave-333?style=flat-square" alt="Plataformas">
    <a href="LICENSE"><img src="https://img.shields.io/github/license/eyverode/clavero?style=flat-square&color=333" alt="Licencia: MIT"></a>
  </p>

  <p>
    <a href="https://eyver.top/clavero/es/">Web</a> ·
    <a href="https://github.com/eyverode/clavero/releases/latest/download/clavero.zip">Descargar</a> ·
    <a href="#funciones">Funciones</a> ·
    <a href="#instalación">Instalación</a> ·
    <a href="#compilar-desde-el-código">Compilar</a> ·
    <a href="https://github.com/eyverode/clavero/issues">Problemas</a>
  </p>

  <p><sub><a href="README.md">English</a> · <a href="README-ZH.md">简体中文</a> · <a href="README-DE.md">Deutsch</a> · Español · <a href="README-FR.md">français</a> · <a href="README-JA.md">日本語</a> · <a href="README-KO.md">한국어</a> · <a href="README-PT.md">Português</a> · <a href="README-RU.md">Русский</a></sub></p>
</div>

<p align="center">
  <img src=".github/banner-en.webp" alt="Clavero, un gestor de contraseñas para Chrome: todas las llaves, en una mano" width="100%">
</p>

## Por qué Clavero

Casi todos los gestores de contraseñas guardan tu bóveda en sus servidores y piden una cuenta para abrirla. Clavero la guarda en tu computador, sin nada en lo que registrarse ni nada que renovar. Si quieres poder volver cuando ese computador falte, puedes activar una copia que se cifra antes de salir.

| | Clavero | Bitwarden | 1Password |
| --- | --- | --- | --- |
| Precio | **Gratis, sin plan de pago** | Plan gratis y Premium de pago | De pago, con 14 días de prueba |
| Cuenta | **Opcional**, con Google o tu correo, solo para la copia en la nube | Obligatoria | Obligatoria |
| Dónde se guarda la bóveda | **En tu computador**, y una copia cifrada si la activas | En su nube o en un servidor tuyo | En su nube |
| Códigos de un solo uso (TOTP) | **Incluidos** | Con Premium | Incluidos |
| Sincronización entre equipos | Opcional | **Sí** | **Sí** |
| App de teléfono | No, una web de solo lectura | **Sí** | **Sí** |
| Auditoría de seguridad externa | No | **Sí** | **Sí** |

<sub>Comprobado el 28 de diciembre de 2026: [planes](https://bitwarden.com/help/password-manager-plans/) y [auditorías](https://bitwarden.com/help/is-bitwarden-audited/) de Bitwarden, [precios](https://1password.com/pricing/password-manager) y [evaluaciones](https://support.1password.com/security-assessments/) de 1Password. Si necesitas una app de teléfono, Bitwarden la tiene, y un plan gratis.</sub>

| Qué hace | Tiempo |
| --- | --- |
| Rellenar un formulario que aparece tarde | **18 ms** |
| Guardar una cuenta | **20 ms** |
| Abrir con 1.000 cuentas | **87 ms** |
| Desbloquear, lento a propósito para frenar a quien adivine | 233 ms |

<sub>Medido en Chrome sobre Linux, en un portátil sin otra carga, con un Core i5 de 1 GHz y cuentas inventadas, con la versión 1.2.0 de Hush, el nombre anterior de Clavero. Comparados, los dos tardan lo mismo en abrirse.</sub>

## Contenido

- [Por qué Clavero](#por-qué-clavero)
- [Funciones](#funciones)
- [Demo](#demo)
- [Capturas](#capturas)
- [Instalación](#instalación)
- [Uso](#uso)
- [Seguridad](#seguridad)
- [Compilar desde el código](#compilar-desde-el-código)
- [Notas](#notas)
- [Contribuir](#contribuir)
- [Licencia](#licencia)
- [Agradecimientos](#agradecimientos)
- [Historial de estrellas](#historial-de-estrellas)

## Funciones

**Rellenar**
- **Autorrelleno:** rellena al abrir la página, también en formularios de dos pasos, desde el menú del campo, el clic derecho o `Ctrl+Shift+L`. Elige primero la cuenta de tu primer usuario por defecto.
- **Mientras escribes:** completa el usuario o el correo y pone su contraseña. Con tarjetas e identidades, `Tab` rellena la primera sugerencia.
- **Tus datos:** con una identidad guardada, los formularios que piden nombre, dirección, teléfono y demás se rellenan solos, también cuando sus campos no están bien rotulados. Se adapta a cada uno: apellidos juntos o separados, la fecha en un campo o en tres, el teléfono con o sin indicativo, ciudades que cargan después del departamento. Los documentos, tu fecha de nacimiento y las tarjetas esperan a tu clic.
- **La llave en el campo:** haz clic en un campo sobre ti y aparece en él una llave pequeña. Con un clic rellena todo el formulario. Si Clavero no conoce un campo, eliges qué va ahí y lo recuerda para ese sitio.
- **Buscador rápido:** `Ctrl+Shift+Y`, unas letras y `Enter`. Las cuentas de la página en la que estás salen primero, y el nombre se completa mientras escribes.
- **Passkeys al momento:** cuando una web te pide la passkey, Clavero la usa sin abrir otra ventana. Si tienes varias, te las enseña y entra con la de siempre, salvo que elijas otra. Al crear una, propone primero la cuenta con la que estás. Se apaga en Ajustes.
- **Passkeys en incógnito:** entra solo con la passkey de tu usuario por defecto en las webs que la piden al cargar, una vez por web. Activa antes «Permitir en modo Incógnito» en `chrome://extensions`. Si no hay passkey, rellena esa cuenta.

**Códigos de dos pasos**
- **Se guardan desde la página:** cuando una web muestra su código QR, Clavero ofrece guardarlo. Un clic en **Guardar** lo lee, lo pone en la cuenta que corresponde y escribe las seis cifras. Pregunta antes si hay varias cuentas posibles o si una ya tiene código.
- **A tiempo:** un aro alrededor del icono se vacía mientras el código caduca, y el siguiente aparece antes de que lo necesites.
- **Sin conexión:** los códigos se calculan en tu computador. Nunca se usa la cámara.
- **Mudanza:** con imágenes de los QR de **Transferir cuentas** de Google Authenticator, con la imagen de cualquier QR de configuración o escribiendo la clave.

**La copia en la nube, si la activas**
- **Primero se cifra:** la bóveda entera se cierra en tu computador y después sube a una carpeta oculta de **tu propio Google Drive**, dentro de tu espacio. Google no puede leerla, y el autor de Clavero ni siquiera puede ver que existe.
- **O con tu correo:** una sola contraseña maestra abre la cuenta y cifra la copia. Clavero envía un valor calculado con ella, nunca la contraseña. Esa copia está en el servidor de Clavero, que ve tu correo, el tamaño y las fechas, y no puede abrirla.
- **Aún en pruebas en Google:** por ahora Google solo deja activar la copia en Drive a las cuentas de la lista de prueba de Clavero. La cuenta con tu correo está abierta a todos.
- **Para volver:** en otro computador, entra con la misma cuenta y abre la copia con tu contraseña maestra o tu código de recuperación.
- **Varios equipos:** los cambios pasan de uno a otro. Si dos editan la misma ficha, Clavero pregunta y conserva las dos versiones.
- **Desde el teléfono:** [claverokey.web.app](https://claverokey.web.app) muestra tus cuentas y códigos, solo para leer, y se cierra tras dos minutos sin actividad.

**Registrarse**
- **En un clic:** en cualquier campo de contraseña, la lista termina con **Generar y guardar contraseña**. Rellena contraseña y confirmación, completa el usuario si está vacío, guarda y ofrece **Deshacer**.
- **El siguiente de la lista:** en un registro escribe tus datos y el primero de tus usuarios predeterminados que no tenga cuenta en esa web. Si el primero ya la tiene, usa el segundo, y así en orden. Los inicios de sesión siguen igual.
- **Sugerencias:** en un registro sin cuentas guardadas, propone tu usuario y una contraseña, y guarda al enviar. Se activa o desactiva en Ajustes.
- **Generador:** contraseñas, frases y usuarios. Señala claves débiles, repetidas y webs `http`.

**La bóveda**
- **Desde el popup:** la llave de la página que tienes abierta va primero, en grande. Filtra por tipo o por favoritos, copia el número, la fecha o el CVC de una tarjeta en un clic, y crea, edita o elimina sin abrir la bóveda.
- **Más que contraseñas:** guarda y usa passkeys, códigos TOTP, tarjetas, identidades, notas y claves SSH.
- **Desbloqueo:** con PIN, o con huella o rostro donde Chrome lo permite (Windows Hello, Touch ID). Tras cerrar Chrome, el PIN pide antes la contraseña maestra una vez.
- **Mudanza:** lee JSON de Bitwarden (normal o con contraseña) y CSV, además de Chrome, Edge, Brave, Firefox, Safari, 1Password, LastPass, KeePass, Dashlane y Proton Pass.
- **Iconos de las webs:** se leen de los que Chrome ya guarda de las webs que visitas. No descarga nada; si Chrome no lo tiene, queda la inicial.

**Aspecto**
- **Una llave para cada cuenta:** el corte sale del nombre de la cuenta, nunca de la contraseña, y el icono de la web va en el ojo. La encuentras antes de leer.
- **Liquid Glass:** solo en la navegación, en claro y oscuro, y se vuelve opaco si tu sistema pide menos transparencia.
- **Movimiento y sonido:** los avisos y los cambios tienen animación y sonido. Los sonidos se apagan en Ajustes, y las animaciones respetan «reducir movimiento».

## Demo

https://github.com/user-attachments/assets/8fb8b997-b243-4633-af9a-7fc8925e0b17

<sub>26 segundos, en inglés. Empieza sin sonido: actívalo. Con subtítulos en nueve idiomas, en [la web](https://eyver.top/clavero/#film).</sub>

## Capturas

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/lock-l.webp" alt="Bloqueada: la llave grande y el campo de la contraseña maestra" width="100%"><br><sub>Bloqueada: la llave grande y el campo de la contraseña maestra</sub></td>
    <td width="33%" valign="top"><img src="docs/keys-l.webp" alt="La lista: la llave de esta página en grande y las demás debajo" width="100%"><br><sub>La lista: la llave de esta página en grande y las demás debajo</sub></td>
    <td width="33%" valign="top"><img src="docs/codes-l.webp" alt="Los códigos, cada uno con el tiempo que le queda" width="100%"><br><sub>Los códigos, cada uno con el tiempo que le queda</sub></td>
  </tr>
</table>

<table>
  <tr>
    <td width="50%" valign="top"><img src=".github/menu-en.webp" alt="El menú dentro de un campo de una página" width="100%"><br><sub>El menú dentro de un campo de una página</sub></td>
    <td width="50%" valign="top"><img src=".github/save-en.webp" alt="Clavero ofrece guardar una cuenta nueva" width="100%"><br><sub>Clavero ofrece guardar una cuenta nueva</sub></td>
  </tr>
</table>

## Instalación

Clavero no está en la Chrome Web Store, así que las versiones nuevas se instalan a mano.

<details open>
<summary><b>Chrome, Edge, Brave y Chromium</b></summary>

1. Descarga [**clavero.zip**](https://github.com/eyverode/clavero/releases/latest/download/clavero.zip), siempre la última versión, y descomprímelo en una carpeta que vayas a conservar. O clona el repositorio.
2. Abre `chrome://extensions`, activa el modo de desarrollador, pulsa **Cargar descomprimida** y elige la carpeta (`extension/` si clonaste).
3. Clavero te pregunta cómo empezar: con **Google**, con **tu correo** o **solo en este equipo**. Si tu cuenta ya tiene una copia, la trae. Si no, ahí creas tu contraseña maestra. Nadie puede recuperarla por ti, así que guárdala bien.
4. En Ajustes, escribe tu **usuario por defecto** (`defaultUsers`). Viene vacío.

</details>

<details>
<summary><b>Una copia en un archivo de tu computador</b> (opcional)</summary>

Para tener una copia en un archivo, abre **Ajustes**, **Copias** y pulsa **Guardar en Descargas**. Chrome pide permiso una vez y no hay nada que instalar, en Windows, macOS o Linux. La copia es `Clavero/clavero.json`, en tu carpeta de descargas, cifrada con tu contraseña maestra y al día con cada cambio. Para recuperarla, impórtala en Clavero o en Bitwarden. Si Chrome está puesto para preguntar dónde guardar cada archivo, apágalo antes.

Para guardarla en otro sitio, pulsa **Elegir otra carpeta** y elige la que quieras, como un disco externo o Documentos. Chrome puede retirar ese permiso al cerrarse; entonces Clavero muestra un botón **Permitir**. Elige **Permitir en cada visita** cuando Chrome lo ofrezca y no volverá a preguntar. Brave oculta esta opción. Para leer un archivo que cambia fuera de Clavero, en Linux y macOS clona el repositorio, ejecuta `./install.sh` (necesita [Rust](https://rustup.rs/)) y escribe la ruta en **Escribir una ruta exacta**.

| Archivo | Comportamiento |
| --- | --- |
| `.json` (Bitwarden) | Siempre la copia actual de tu bóveda, cifrada con tu contraseña maestra en el formato de Bitwarden, que también puede abrirla. Clavero escribe en él cada cambio. Puedes quitarle el cifrado; entonces quien abra el archivo puede leerlo. |
| `.csv` | Se vuelve a leer cuando cambia. Clavero nunca escribe en él. |
| `.hush` | Bóveda cifrada propia de Clavero, de lectura y escritura. Clavero se llamaba Hush, y el archivo conserva esa terminación para que las copias anteriores se sigan abriendo. |

</details>

Todas las versiones, con las novedades de cada una, están en [Releases](https://github.com/eyverode/clavero/releases). Para comprobar una descarga, compárala con `SHA256SUMS.txt`: `sha256sum --check --ignore-missing SHA256SUMS.txt`.

Para actualizar, cambia los archivos de la carpeta por los del ZIP nuevo y pulsa recargar en `chrome://extensions`. Lo que tengas guardado se queda.

## Uso

| Para… | Haz esto |
| --- | --- |
| **Rellenar una cuenta** | Abre la página. Si no se rellena, haz clic en el campo o pulsa `Ctrl+Shift+L`. |
| **Buscar una cuenta** | `Ctrl+Shift+Y`, unas letras y `Enter`. |
| **Crear una cuenta** | Haz clic en el campo de contraseña y elige **Generar y guardar contraseña**. |
| **Rellenar una tarjeta o una identidad** | Haz clic en la llave del campo, o empieza a escribir y pulsa `Tab`. |
| **Copiar el número, la fecha o el CVC** | Abre Clavero, elige **Tarjetas** y pulsa el botón de la tarjeta. |
| **Traer tus contraseñas** | Expórtalas desde tu gestor actual e importa el archivo en Clavero. Después borra ese archivo: es texto plano. |
| **Guardar un código de dos pasos** | En la página del QR, pulsa **Guardar** en el aviso de Clavero. Si no sale, abre Clavero, elige **Códigos** y pulsa **+**. |
| **Activar la copia en la nube** | Pulsa **Continuar con Google** o **Continuar con mi correo**, en la ventana de Clavero o en **Ajustes**, y elige tu cuenta. Escribe en papel el código de recuperación. |
| **Recuperar la bóveda en otro computador** | Instala Clavero allí y, en la primera pantalla, entra con la misma cuenta. |
| **Llevarla sin nube** | Llévala en un archivo `.hush` cifrado. |

## Seguridad

La bóveda se cifra con AES-256-GCM. La clave sale de la contraseña maestra con Argon2id (64 MiB, 3 pasadas) en Rust/WebAssembly. Las páginas solo reciben la credencial que se rellena, y solo si coincide el origen que indica el navegador.

El [manifiesto](extension/manifest.json) enumera las cuatro únicas direcciones exteriores a las que Chrome deja conectarse a las páginas y al proceso de fondo de Clavero. `www.googleapis.com` guarda la copia cifrada en tu Drive. `identitytoolkit.googleapis.com`, `securetoken.googleapis.com` y `firestore.googleapis.com` atienden las cuentas con correo y las copias antiguas hechas con Hush, el nombre anterior de Clavero. Con la copia apagada, Clavero no usa ninguna.

El único permiso que le pide a Google es [`drive.appdata`](https://developers.google.com/workspace/drive/api/guides/api-specific-auth): su propia carpeta oculta y ningún otro archivo tuyo.

La copia sube cifrada con la misma clave que la bóveda. Esa clave se envuelve además con el código de recuperación, que se muestra una vez y nunca se sube. Quien entre en tu cuenta de Google, o en el servidor de Clavero, podría descargar la copia cifrada y probar contraseñas maestras, así que elige una larga. La [página de privacidad](https://eyver.top/clavero/es/privacy/) dice qué se guarda, quién puede verlo y cómo se borra.

## Compilar desde el código

La extensión funciona tal como está en `extension/`. Sus partes en Rust son el cifrado (WebAssembly) y el programa que lee archivos locales. Necesitas [Rust](https://rustup.rs/).

```sh
git clone https://github.com/eyverode/clavero.git
cd clavero
rustup target add wasm32-unknown-unknown
./install.sh
```

El lector de QR, el acceso con Google y la web de solo lectura se empaquetan desde `cloud/`, con el proyecto indicado en `cloud/config.json`. Si su `projectId` y su `driveClient` están vacíos, la compilación sale sin nube y no se conecta con nadie:

```sh
cd cloud && npm ci && npm run build
```

Las pruebas unitarias solo necesitan Node.js:

```sh
node --test test/*.test.mjs
```

## Notas

- No tiene app de teléfono. La web es de solo lectura y no rellena otras páginas.
- Solo códigos por tiempo (TOTP y Steam). No admite mensajes de texto, avisos push ni códigos por contador.
- El archivo `.json` guarda también las claves de tus códigos. Si le quitas el cifrado, quedan ahí en texto plano.
- No tiene auditoría de seguridad externa. El código es abierto, así que cualquiera puede revisarlo.
- Si pierdes la contraseña maestra y no tienes copia en la nube con su código de recuperación, pierdes la bóveda.
- Los ajustes y la web de solo lectura están en español. El menú del campo, en español e inglés.
- En webs con formularios poco comunes puede fallar.

## Contribuir

¿Encontraste un fallo o una web donde Clavero no rellena? [Abre un issue](https://github.com/eyverode/clavero/issues) con la dirección de la página, nunca con tus datos. Los pull requests son bienvenidos. Cómo hacerlo está en [Contributing](CONTRIBUTING.md) (en inglés). Para avisar de una vulnerabilidad, sigue la [política de seguridad](SECURITY.md): en privado, nunca en un issue.

## Licencia

Clavero tiene licencia [MIT](LICENSE).

## Agradecimientos

- La [Public Suffix List](https://publicsuffix.org) (MPL-2.0), para saber a qué web pertenece cada cuenta.
- [jsQR](https://github.com/cozmo/jsQR), para leer los QR, y el [SDK de Firebase](https://github.com/firebase/firebase-js-sdk), para la copia en la nube, los dos con licencia [Apache 2.0](extension/vendor/jsqr-LICENSE.txt).
- Familjen Grotesk, con licencia [OFL](extension/ui/clavero-font-OFL.txt).
- Música de la película: «Shiny Tech», de [Kevin MacLeod](https://incompetech.com/music/royalty-free/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), recortada y mezclada con voz y efectos. Narración hecha con ElevenLabs.
- Los nombres de los productos son de sus dueños, que no tienen relación con Clavero.

## Historial de estrellas

<a href="https://www.star-history.com/?repos=eyverode%2Fclavero&type=date&legend=bottom-right">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&theme=dark&legend=bottom-right" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
   <img alt="Historial de estrellas" src="https://api.star-history.com/chart?repos=eyverode/clavero&type=date&legend=bottom-right" />
 </picture>
</a>
