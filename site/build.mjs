// Writes docs/ (GitHub Pages) in English and Spanish: node site/build.mjs
import fs from 'node:fs';
import { privacy } from './privacy.mjs';
const at = p => new URL(p, import.meta.url), out = '../docs/';
const REPO = 'https://github.com/eyverode/clavero', ZIP = `${REPO}/releases/latest/download/clavero.zip`;
const BW1 = 'https://community.bitwarden.com/t/chrome-extension-takes-forever-to-load-ui-after-authenticating-and-is-extremely-slow-and-unresponsive/68522';
const BW2 = 'https://community.bitwarden.com/t/extension-causes-severe-page-load-slowdowns-on-unrelated-sites-not-an-autofill-issue/101115';
const OP = 'https://www.1password.community/1password-at-home-31/what-justifies-the-huge-subscription-price-increase-24103/index1.html';
const GA = 'https://apps.apple.com/us/app/google-authenticator/id388497605', GS = 'https://www.macrumors.com/2023/04/27/google-authenticator-cloud-sync-no-e2e';
// The setup QR of a made-up account. It scans: a phone shows the same six digits as the page.
const QR = [33, 'M0 0h7v1h-7zM9 0h1v1h-1zM15 0h1v1h-1zM18 0h4v1h-4zM23 0h1v1h-1zM26 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h2v1h-2zM11 1h5v1h-5zM21 1h2v1h-2zM24 1h1v1h-1zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h3v1h-3zM13 2h1v1h-1zM19 2h1v1h-1zM21 2h2v1h-2zM24 2h1v1h-1zM26 2h1v1h-1zM28 2h3v1h-3zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM11 3h2v1h-2zM15 3h3v1h-3zM20 3h1v1h-1zM22 3h1v1h-1zM26 3h1v1h-1zM28 3h3v1h-3zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM19 4h2v1h-2zM22 4h3v1h-3zM26 4h1v1h-1zM28 4h3v1h-3zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM12 5h2v1h-2zM15 5h2v1h-2zM20 5h2v1h-2zM24 5h1v1h-1zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h7v1h-7zM12 7h1v1h-1zM14 7h1v1h-1zM16 7h1v1h-1zM18 7h2v1h-2zM21 7h1v1h-1zM0 8h5v1h-5zM6 8h5v1h-5zM12 8h2v1h-2zM17 8h2v1h-2zM22 8h1v1h-1zM25 8h1v1h-1zM27 8h1v1h-1zM29 8h1v1h-1zM31 8h1v1h-1zM0 9h1v1h-1zM2 9h2v1h-2zM8 9h2v1h-2zM12 9h1v1h-1zM14 9h1v1h-1zM17 9h1v1h-1zM19 9h3v1h-3zM23 9h2v1h-2zM29 9h4v1h-4zM0 10h2v1h-2zM4 10h6v1h-6zM14 10h2v1h-2zM20 10h2v1h-2zM25 10h2v1h-2zM28 10h4v1h-4zM1 11h1v1h-1zM8 11h4v1h-4zM13 11h1v1h-1zM15 11h1v1h-1zM20 11h3v1h-3zM28 11h4v1h-4zM2 12h3v1h-3zM6 12h2v1h-2zM9 12h1v1h-1zM13 12h1v1h-1zM17 12h2v1h-2zM22 12h1v1h-1zM24 12h2v1h-2zM27 12h3v1h-3zM2 13h4v1h-4zM7 13h2v1h-2zM10 13h5v1h-5zM18 13h3v1h-3zM23 13h5v1h-5zM29 13h2v1h-2zM32 13h1v1h-1zM1 14h2v1h-2zM4 14h1v1h-1zM6 14h2v1h-2zM11 14h2v1h-2zM15 14h1v1h-1zM18 14h1v1h-1zM20 14h3v1h-3zM25 14h1v1h-1zM27 14h1v1h-1zM30 14h2v1h-2zM0 15h1v1h-1zM3 15h1v1h-1zM7 15h8v1h-8zM17 15h3v1h-3zM21 15h2v1h-2zM24 15h2v1h-2zM27 15h1v1h-1zM29 15h2v1h-2zM0 16h1v1h-1zM5 16h4v1h-4zM10 16h1v1h-1zM13 16h1v1h-1zM15 16h2v1h-2zM18 16h1v1h-1zM20 16h1v1h-1zM22 16h1v1h-1zM24 16h2v1h-2zM28 16h1v1h-1zM0 17h1v1h-1zM2 17h2v1h-2zM5 17h1v1h-1zM8 17h1v1h-1zM11 17h4v1h-4zM16 17h1v1h-1zM18 17h6v1h-6zM26 17h1v1h-1zM31 17h2v1h-2zM0 18h2v1h-2zM3 18h4v1h-4zM10 18h3v1h-3zM17 18h2v1h-2zM20 18h2v1h-2zM24 18h4v1h-4zM30 18h2v1h-2zM0 19h1v1h-1zM2 19h3v1h-3zM11 19h1v1h-1zM13 19h3v1h-3zM19 19h3v1h-3zM23 19h1v1h-1zM25 19h1v1h-1zM30 19h1v1h-1zM2 20h1v1h-1zM4 20h3v1h-3zM8 20h1v1h-1zM13 20h1v1h-1zM16 20h2v1h-2zM19 20h2v1h-2zM22 20h4v1h-4zM28 20h2v1h-2zM31 20h1v1h-1zM0 21h2v1h-2zM3 21h1v1h-1zM7 21h1v1h-1zM11 21h4v1h-4zM16 21h1v1h-1zM18 21h2v1h-2zM23 21h1v1h-1zM26 21h1v1h-1zM31 21h2v1h-2zM0 22h1v1h-1zM2 22h1v1h-1zM4 22h1v1h-1zM6 22h1v1h-1zM10 22h4v1h-4zM15 22h1v1h-1zM17 22h2v1h-2zM20 22h3v1h-3zM25 22h1v1h-1zM28 22h1v1h-1zM31 22h1v1h-1zM0 23h1v1h-1zM2 23h4v1h-4zM7 23h1v1h-1zM9 23h5v1h-5zM15 23h1v1h-1zM17 23h2v1h-2zM20 23h2v1h-2zM24 23h2v1h-2zM28 23h1v1h-1zM30 23h3v1h-3zM0 24h1v1h-1zM2 24h1v1h-1zM6 24h2v1h-2zM9 24h1v1h-1zM11 24h1v1h-1zM13 24h1v1h-1zM17 24h3v1h-3zM22 24h1v1h-1zM24 24h5v1h-5zM31 24h2v1h-2zM8 25h2v1h-2zM11 25h2v1h-2zM14 25h1v1h-1zM18 25h4v1h-4zM24 25h1v1h-1zM28 25h2v1h-2zM32 25h1v1h-1zM0 26h7v1h-7zM8 26h3v1h-3zM12 26h2v1h-2zM15 26h2v1h-2zM18 26h1v1h-1zM20 26h5v1h-5zM26 26h1v1h-1zM28 26h2v1h-2zM31 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h3v1h-3zM13 27h1v1h-1zM15 27h1v1h-1zM17 27h1v1h-1zM19 27h6v1h-6zM28 27h1v1h-1zM30 27h1v1h-1zM32 27h1v1h-1zM0 28h1v1h-1zM2 28h3v1h-3zM6 28h1v1h-1zM8 28h1v1h-1zM12 28h2v1h-2zM15 28h2v1h-2zM18 28h2v1h-2zM24 28h5v1h-5zM31 28h2v1h-2zM0 29h1v1h-1zM2 29h3v1h-3zM6 29h1v1h-1zM8 29h7v1h-7zM19 29h2v1h-2zM25 29h1v1h-1zM27 29h3v1h-3zM32 29h1v1h-1zM0 30h1v1h-1zM2 30h3v1h-3zM6 30h1v1h-1zM8 30h1v1h-1zM11 30h2v1h-2zM15 30h3v1h-3zM20 30h1v1h-1zM22 30h1v1h-1zM26 30h1v1h-1zM29 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h1v1h-1zM11 31h1v1h-1zM14 31h4v1h-4zM19 31h1v1h-1zM21 31h1v1h-1zM23 31h1v1h-1zM25 31h3v1h-3zM29 31h2v1h-2zM0 32h7v1h-7zM8 32h4v1h-4zM15 32h3v1h-3zM22 32h1v1h-1zM24 32h1v1h-1zM26 32h1v1h-1zM29 32h1v1h-1zM31 32h1v1h-1z'];
const LP = 'https://en.wikipedia.org/wiki/LastPass_2022_data_breach';

const T = {
  en: {
    film: 'Twenty-six seconds, one key', filma: 'Film: Clavero cuts a key for each account, fills a form, writes a password and locks it all',
    lang: 'en', other: 'es', otherName: 'Español', home: './', otherHome: 'es/', root: '',
    title: 'Clavero', desc: 'Passwords and one-time codes in Chrome, kept on your computer. A cloud copy only if you turn it on.',
    skip: 'Skip to content', nav: [['try', 'Try it'], ['codes', 'Codes'], ['speed', 'Speed'], ['safe', 'Safety'], ['limits', 'Limits']], get: 'Get Clavero',
    h1: ['Every key,', 'in one hand.'], sub: 'Clavero keeps your passwords and one-time codes in Chrome, on your computer. No account and no paid plan.',
    cta: 'Get Clavero for Chrome', cut: 'Name one of your accounts', names: ['Mail', 'The bank', 'Cinema', 'Library', 'Photos'], cutp: 'This is the key it gets. The cut comes from the name, never from the password.', tryit: 'Try it here',
    h2a: 'What people say about the others',
    said: [
      ['Vault takes 20 - 30 seconds to load.', 'Bitwarden forum, June 2024', BW1, 'Clavero opens its list in 87 ms with a thousand logins inside.', 'Two people in that thread did not have the problem.'],
      ['page loads became severely slow on unrelated sites with no login form present', 'Bitwarden forum, August 2026', BW2, 'We loaded a page with 4,000 rows and no form. It painted just as soon with Clavero as without it.', 'Chrome’s load event did end about 70 ms later. An empty extension costs the same.'],
      ['This is just greed, considering the product has got worse in my opinion.', '1Password forum, February 2026, on a yearly price going from €31.80 to €43.80', OP, 'Clavero is free and has no paid plan. The code is MIT, so a price can’t be added to the copy you have.', ''],
      ['New phone, all codes gone', 'Title of a Google Authenticator review, App Store, November 2023', GA, 'Turn on the cloud copy and another computer gets everything back: sign in with Google and type your master password, or your recovery code.', `Google Authenticator can now <a href="${GS}">sync codes to a Google account</a> too.`],
    ],
    lp: ['In 2022, attackers copied LastPass customers’ encrypted vaults from its cloud backups.', 'Read what happened', 'Clavero’s cloud copy comes switched off. If you turn it on, a stolen copy could still be attacked by guessing, so Clavero won’t start it until your master password is a strong one.'],
    h2b: 'Go on, sign up for something', tryp: 'Click the password field. This is the menu Clavero shows on real sites, and nothing you type here leaves the page.',
    form: ['Create your account', 'Email', 'Password', 'Confirm password', 'Create account'], gen: 'Generate and save password', saved: 'Saved', undo: 'Undo', undone: 'Undone',
    h2k: 'Six digits, with the next six on the way', codep: 'This one is real and changes every 30 seconds. The line underneath is the time it has left. Near the end, the next one shows up.', next: 'Next',
    h2q: 'Keeping one takes a click', qrp: ['When a site shows you a QR code for two-step verification, Clavero offers to keep it. Press Save and it reads the code, puts it in the right account and types the six digits. It doesn’t look at the image before that.', 'Scan this one with your phone if you like. You’ll get the same digits as above.', 'Codes you already have in Google Authenticator come over with a screenshot of its export screen, and Clavero tells you how many made it: 12 of 12.'],
    setup: ['Two-step verification', 'Scan the code with your authenticator app.', 'Six-digit code', 'Continue'], ask: ['Save the code in Clavero?', 'Clavero will read the QR when you click Save.', 'Not now', 'Save', 'Code saved'],
    h2h: 'You spot it before you read it', allp: 'Each account has a key with its own cut, and the icon of the site in its eye. The one for the page you are on comes first, in large, with a single button: fill. The screens are in Spanish for now.', alts: ['Locked: a large key and the field for the master password', 'The list: the key of this page in large and the rest below, one per row', 'The codes: each account with its six digits and the time left'],
    h2d: 'The dot is Clavero opening', speedp: 'Both are drawn to the same scale: the dot is 87 ms, the time Clavero takes to open. The line is the 20 seconds from that first complaint.',
    ms: [['18 ms', 'to fill a form that shows up late'], ['20 ms', 'to save a login'], ['87 ms', 'to open with 1,000 logins'], ['233 ms', 'to unlock. This one is slow on purpose, because it slows down anyone guessing your master password too']],
    speedn: 'Measured in Chrome on Linux, on an idle laptop with a 1 GHz Core i5 and made-up logins, with version 1.2.0 of Hush, as Clavero was called before. Side by side, the two take the same to open.',
    h2e: 'It couldn’t tell if it wanted to', secret: ['Type a secret', 'I ate the last slice', 'What would be uploaded'], safep: 'That is your text, encrypted in this page with AES-256-GCM, the cipher Clavero uses. The page doesn’t send it anywhere. Clavero does the same to your whole vault, on your computer, before any of it leaves. With the cloud copy off, nothing leaves at all.', safel: 'Read what is stored and who can see it',
    safe: [['Locked with', 'your master password, through Argon2id. It needs 64 MiB of memory for every guess.'], ['Google knows', 'who you are, because you sign in with it to find your copy. It can’t open the vault.'], ['You keep', 'a recovery code of six groups. Clavero asks you to type two of them back before the first upload, so you know you wrote it down.'], ['Chrome allows', `Clavero’s own pages and background process four outside addresses, all Google’s, for the cloud copy. The rest are blocked in the <a href="${REPO}/blob/main/extension/manifest.json">manifest</a>.`]],
    h2f: 'What it won’t do',
    limits: [['Open the cloud copy to everyone yet.', 'Google still limits it to the accounts on Clavero’s test list. Passwords, codes and backup files work without it.'], ['Update a locked computer.', 'With the cloud copy on, your changes reach your other computers in seconds, as long as Clavero is unlocked there. A locked one catches up when you unlock it.'], ['Be an app on your phone.', 'From a phone you can open your copy in the browser and read it. You can’t edit it there.'], ['Keep your codes apart from your passwords.', 'Having both in one place is handier and less safe. For the accounts that matter most, think about a separate app for the codes.'], ['Show you an audit.', 'Nobody outside has reviewed it. The code is open, so anyone can.'], ['Let you in without a key.', 'If you lose your master password and you have no recovery code, the vault is gone.'], ['Speak English in Settings.', 'They are in Spanish for now. The menu on web pages speaks both.']],
    limitn: 'If you need a real phone app, Bitwarden has one and a free plan.',
    h2g: 'Three steps and no sign-up',
    steps: [['Download it', 'and unzip the file somewhere it can stay.'], ['Open chrome://extensions', 'and turn on Developer mode, at the top right.'], ['Press Load unpacked', 'and choose the folder. Clavero will ask you for a master password.']],
    stepn: 'It isn’t in the Chrome Web Store, so new versions are installed by hand. It imports from Bitwarden, 1Password, LastPass, Dashlane, Proton Pass, KeePass, Chrome, Firefox and Safari.',
    end: 'Locked.', links: [['Source code', REPO], ['Privacy', 'privacy/'], ['Other things I’ve made', 'https://eyver.top/'], ['MIT licence', `${REPO}/blob/main/LICENSE`]],
    credits: 'The clavero was the keeper of the keys in the castle convent of the Order of Calatrava, and his seal carried two of them. Letter: Familjen Grotesk (OFL). Product names belong to their owners, who have nothing to do with Clavero.',
  },
  es: {
    film: 'Veintiséis segundos, una llave', filma: 'Video en inglés con subtítulos: Clavero corta una llave para cada cuenta, rellena un formulario, escribe una contraseña y lo cierra todo',
    lang: 'es', other: 'en', otherName: 'English', home: './', otherHome: '../', root: '../',
    title: 'Clavero', desc: 'Contraseñas y códigos de un solo uso en Chrome, guardados en tu computador. Copia en la nube solo si la activas.',
    skip: 'Saltar al contenido', nav: [['try', 'Pruébalo'], ['codes', 'Códigos'], ['speed', 'Velocidad'], ['safe', 'Seguridad'], ['limits', 'Límites']], get: 'Descargar',
    h1: ['Todas las llaves,', 'en una mano.'], sub: 'Clavero guarda tus contraseñas y tus códigos de un solo uso en Chrome, en tu computador. Sin cuenta y sin plan de pago.',
    cta: 'Descargar para Chrome', cut: 'Escribe el nombre de una de tus cuentas', names: ['Correo', 'El banco', 'Cine', 'Biblioteca', 'Fotos'], cutp: 'Esta es la llave que le toca. El corte sale del nombre, nunca de la contraseña.', tryit: 'Pruébalo aquí',
    h2a: 'Lo que la gente dice de los demás',
    said: [
      ['La bóveda tarda de 20 a 30 segundos en cargar.', 'Foro de Bitwarden, junio de 2024 (traducido)', BW1, 'Clavero abre su lista en 87 ms con mil cuentas dentro.', 'A dos personas de ese hilo no les pasaba.'],
      ['Las páginas empezaron a cargar lentísimo en sitios sin ningún formulario de acceso.', 'Foro de Bitwarden, agosto de 2026 (traducido)', BW2, 'Cargamos una página con 4.000 filas y sin formularios. Se pintó igual de rápido con Clavero que sin él.', 'El evento de carga de Chrome sí terminó unos 70 ms después. Una extensión vacía cuesta lo mismo.'],
      ['Esto es pura codicia, sobre todo porque el producto ha empeorado, en mi opinión.', 'Foro de 1Password, febrero de 2026, sobre un precio anual que pasó de 31,80 € a 43,80 € (traducido)', OP, 'Clavero es gratis y no tiene plan de pago. El código es MIT: a la copia que ya tienes nadie le puede poner precio.', ''],
      ['Teléfono nuevo, y adiós a todos los códigos', 'Título de una reseña de Google Authenticator, App Store, noviembre de 2023 (traducido)', GA, 'Con la copia en la nube activada, otro computador lo recupera todo: entras con Google y escribes tu contraseña maestra o tu código de recuperación.', `Google Authenticator ya puede <a href="${GS}">sincronizar los códigos con una cuenta de Google</a>.`],
    ],
    lp: ['En 2022, unos atacantes copiaron las bóvedas cifradas de los clientes de LastPass desde sus respaldos en la nube.', 'Lee qué pasó', 'La copia en la nube de Clavero viene apagada. Si la activas, a una copia robada aún se le podrían probar contraseñas, así que Clavero no la empieza hasta que tu contraseña maestra sea fuerte.'],
    h2b: 'Anda, regístrate en algo', tryp: 'Haz clic en el campo de contraseña. Este es el menú que Clavero muestra en las webs de verdad, y nada de lo que escribas aquí sale de la página.',
    form: ['Crea tu cuenta', 'Correo', 'Contraseña', 'Confirma la contraseña', 'Crear cuenta'], gen: 'Generar y guardar contraseña', saved: 'Guardada', undo: 'Deshacer', undone: 'Deshecho',
    h2k: 'Seis cifras, y las seis siguientes en camino', codep: 'Este es de verdad y cambia cada 30 segundos. La línea de abajo es el tiempo que le queda. Cerca del final aparece el siguiente.', next: 'Luego',
    h2q: 'Guardar uno es un clic', qrp: ['Cuando una web te enseña un código QR para la verificación en dos pasos, Clavero te ofrece guardarlo. Pulsas Guardar y lo lee, lo pone en la cuenta que toca y escribe las seis cifras. Antes de eso no mira la imagen.', 'Escanéalo con el teléfono si quieres. Te saldrán las mismas cifras de arriba.', 'Los códigos que ya tienes en Google Authenticator se traen con una captura de su pantalla de exportar, y Clavero te dice cuántos llegaron: 12 de 12.'],
    setup: ['Verificación en dos pasos', 'Escanea el código con tu app de autenticación.', 'Código de seis cifras', 'Continuar'], ask: ['¿Guardar el código en Clavero?', 'Clavero leerá el QR cuando pulses Guardar.', 'Ahora no', 'Guardar', 'Código guardado'],
    h2h: 'La encuentras antes de leer', allp: 'Cada cuenta tiene una llave con su propio corte y el icono de la web en el ojo. La de la página que tienes abierta va primero, en grande, con un solo botón: rellenar.', alts: ['Bloqueada: una llave grande y el campo de la contraseña maestra', 'La lista: la llave de esta página en grande y las demás debajo, una por fila', 'Los códigos: cada cuenta con sus seis cifras y el tiempo que le queda'],
    h2d: 'El punto es Clavero al abrirse', speedp: 'Los dos están a la misma escala: el punto son 87 ms, lo que tarda Clavero en abrirse. La línea son los 20 segundos de la primera queja.',
    ms: [['18 ms', 'para rellenar un formulario que aparece tarde'], ['20 ms', 'para guardar una cuenta'], ['87 ms', 'para abrirse con 1.000 cuentas'], ['233 ms', 'para desbloquear. Es lento a propósito, porque también frena a quien intente adivinar tu contraseña maestra']],
    speedn: 'Medido en Chrome sobre Linux, en un portátil sin otra carga, con un Core i5 de 1 GHz y cuentas inventadas, con la versión 1.2.0 de Hush, como se llamaba antes Clavero. Comparados, los dos tardan lo mismo en abrirse.',
    h2e: 'No podría contarlo ni aunque quisiera', secret: ['Escribe un secreto', 'Yo me comí el último pedazo', 'Lo que se subiría'], safep: 'Ese es tu texto, cifrado en esta página con AES-256-GCM, el mismo cifrado que usa Clavero. La página no lo envía a ningún sitio. Clavero hace eso con toda tu bóveda, en tu computador, antes de que salga nada. Con la copia en la nube apagada, no sale nada.', safel: 'Lee qué se guarda y quién lo puede ver',
    safe: [['Se cierra con', 'tu contraseña maestra, mediante Argon2id, que exige 64 MiB de memoria por cada intento.'], ['Google sabe', 'quién eres, porque entras con él para encontrar tu copia. No puede abrir la bóveda.'], ['Tú guardas', 'un código de recuperación de seis grupos. Antes de la primera subida, Clavero te pide escribir dos, para asegurarse de que lo anotaste.'], ['Chrome permite', `a las páginas y al proceso de fondo de Clavero cuatro direcciones externas, todas de Google, para la copia. Las demás están bloqueadas en el <a href="${REPO}/blob/main/extension/manifest.json">manifiesto</a>.`]],
    h2f: 'Lo que no hace',
    limits: [['Abrir la copia en la nube a todos, todavía.', 'Google aún la limita a las cuentas de la lista de prueba de Clavero. Las contraseñas, los códigos y los archivos de copia funcionan sin ella.'], ['Actualizar un computador bloqueado.', 'Con la copia en la nube activada, tus cambios llegan a tus otros computadores en segundos si Clavero está desbloqueado allí. Si está bloqueado, se pone al día al desbloquearlo.'], ['Ser una app en tu celular.', 'Desde el celular puedes abrir tu copia en el navegador y leerla, pero no editarla.'], ['Separar tus códigos de tus contraseñas.', 'Tenerlos juntos es más cómodo y menos seguro. Para tus cuentas más importantes, piensa en otra app solo para los códigos.'], ['Enseñarte una auditoría.', 'Nadie externo lo ha revisado. El código está abierto para quien quiera hacerlo.'], ['Dejarte entrar sin llave.', 'Si pierdes la contraseña maestra y no tienes código de recuperación, pierdes la bóveda.'], ['Entender formularios muy raros.', 'En algunas webs tendrás que copiar y pegar.']],
    limitn: 'Si necesitas una app de verdad para el celular, Bitwarden tiene una y un plan gratuito.',
    h2g: 'Tres pasos y ningún registro',
    steps: [['Descárgalo', 'y descomprime el archivo donde se vaya a quedar.'], ['Abre chrome://extensions', 'y activa el modo de desarrollador, arriba a la derecha.'], ['Pulsa «Cargar descomprimida»', 'y elige la carpeta. Clavero te pedirá una contraseña maestra.']],
    stepn: 'No está en la Chrome Web Store, así que las versiones nuevas se instalan a mano. Importa desde Bitwarden, 1Password, LastPass, Dashlane, Proton Pass, KeePass, Chrome, Firefox y Safari.',
    end: 'Cerrado.', links: [['Código fuente', REPO], ['Privacidad', 'privacy/'], ['Otras cosas que he hecho', 'https://eyver.top/'], ['Licencia MIT', `${REPO}/blob/main/LICENSE`]],
    credits: 'El clavero guardaba las llaves del convento fortaleza de la Orden de Calatrava, y su sello llevaba dos. Letra: Familjen Grotesk (OFL). Los nombres de otros productos son de sus dueños, que no tienen relación con Clavero.',
  },
};

const TRACKS = { en: 'English', zh: '简体中文', de: 'Deutsch', es: 'Español', fr: 'Français', ja: '日本語', ko: '한국어', pt: 'Português', ru: 'Русский' };
const page = t => { const r = t.root, url = 'https://eyver.top/clavero/'; return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title><meta name="description" content="${t.desc}">
<link rel="canonical" href="${url}${t.lang === 'es' ? 'es/' : ''}"><link rel="alternate" hreflang="en" href="${url}"><link rel="alternate" hreflang="es" href="${url}es/">
<meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.desc}"><meta property="og:image" content="${url}card-${t.lang}.png"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#b3132b">
<link rel="icon" href="${r}icon.png"><link rel="preload" href="${r}clavero.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${r}style.css">
</head>
<body>
<a class="skip" href="#main">${t.skip}</a>
<nav class="bar lens" aria-label="Clavero"><a class="logo" href="${t.home}"><img src="${r}icon.png" alt="" width="30" height="30">Clavero</a><span class="links">${t.nav.map(([id, n]) => `<a href="#${id}">${n}</a>`).join('')}</span><a class="tongue" href="${t.otherHome}" hreflang="${t.other}" lang="${t.other}">${t.otherName}</a><a class="btn small" href="#get">${t.get}</a></nav>
<header class="hero" id="hero">
<svg class="big" viewBox="0 0 74 30" aria-hidden="true"><path id="cut" fill="currentColor" fill-rule="evenodd"/></svg>
<div class="say"><h1>${t.h1.map(l => `<span>${l}</span>`).join(' ')}</h1><p>${t.sub}</p><p class="acts"><a class="btn white" href="${ZIP}">${t.cta}</a><a class="btn ghost" href="#try">${t.tryit}</a></p></div>
<label class="name"><span>${t.cut}</span><input id="who" maxlength="40" autocomplete="off" spellcheck="false" data-names="${t.names.join('|')}" value="${t.names[0]}"><small>${t.cutp}</small></label></header>
<main id="main">
<section class="said"><h2>${t.h2a}</h2>
${t.said.map(([q, who, href, a, note]) => `<article><blockquote cite="${href}"><p>${q}</p><footer><a href="${href}">${who}</a></footer></blockquote><div class="calm"><p>${a}</p>${note ? `<small>${note}</small>` : ''}</div></article>`).join('\n')}
<article class="fact"><p>${t.lp[0]} <a href="${LP}">${t.lp[1]}</a></p><div class="calm"><p>${t.lp[2]}</p></div></article></section>
<section class="try" id="try"><div><h2>${t.h2b}</h2><p>${t.tryp}</p></div>
<form class="sheet" id="demo" autocomplete="off" data-saved="${t.saved}" data-undo="${t.undo}" data-undone="${t.undone}"><h3>${t.form[0]}</h3>
<label>${t.form[1]}<input id="d-mail" type="email" value="ana@example.com" autocomplete="off"></label><label>${t.form[2]}<input id="d-pw" type="password" autocomplete="off"></label><label>${t.form[3]}<input id="d-pw2" type="password" autocomplete="off"></label><button type="submit">${t.form[4]}</button>
<div class="menu lens" id="d-menu" hidden><b>Clavero</b><button type="button" class="btn" id="d-gen">${t.gen}</button></div></form>
<div class="toast lens" id="d-toast" role="status" hidden></div></section>
<section class="codes" id="codes"><h2>${t.h2k}</h2><p class="lead">${t.codep}</p>
<div class="now" id="now" aria-hidden="true">${'<span>0</span>'.repeat(6)}</div><div class="left" aria-hidden="true"><i id="left"></i></div><p class="next" id="next" data-next="${t.next}" aria-hidden="true"></p>
<div class="keep"><form class="sheet" id="setup" autocomplete="off" data-saved="${t.ask[4]}"><h3>${t.setup[0]}</h3><p>${t.setup[1]}</p><svg class="qr" viewBox="-2 -2 ${QR[0] + 4} ${QR[0] + 4}" role="img" aria-label="QR" shape-rendering="crispEdges"><path d="${QR[1]}"/></svg>
<label>${t.setup[2]}<input id="d-code" inputmode="numeric" maxlength="6" autocomplete="off"></label><button type="submit">${t.setup[3]}</button>
<div class="ask lens" id="d-ask"><b>${t.ask[0]}</b><span>lumen.example</span><span>${t.ask[1]}</span><p><button type="button" class="btn ghost" id="d-later">${t.ask[2]}</button><button type="button" class="btn" id="d-keep">${t.ask[3]}</button></p></div></form>
<div><h2>${t.h2q}</h2>${t.qrp.map(p => `<p>${p}</p>`).join('')}</div></div></section>
<section class="film" id="film"><h2>${t.film}</h2><div class="reel"><video data-sonido controls muted playsinline preload="none" poster="${r}film-en.jpg" src="${r}film-en.mp4" aria-label="${t.filma}">${Object.entries(TRACKS).map(([k, n]) => `<track kind="subtitles" srclang="${k}" label="${n}" src="${r}film-en.${k}.vtt">`).join('')}</video></div></section>
<section class="all"><h2>${t.h2h}</h2><p>${t.allp}</p><div class="shots">${['lock', 'keys', 'codes'].map((n, i) => `<picture><source srcset="${r}${n}-d.webp" media="(prefers-color-scheme:dark)"><img src="${r}${n}-l.webp" width="760" height="1120" loading="lazy" alt="${t.alts[i]}"></picture>`).join('')}</div></section>
<section class="speed" id="speed"><h2>${t.h2d}</h2><p>${t.speedp}</p><div class="scale" aria-hidden="true"><i></i><b></b></div>
<dl>${t.ms.map(([n, d]) => `<div><dt>${n}</dt><dd>${d}</dd></div>`).join('')}</dl><small>${t.speedn}</small></section>
<section class="safe" id="safe"><div><h2>${t.h2e}</h2><label class="secret">${t.secret[0]}<input id="d-secret" value="${t.secret[1]}" maxlength="60" autocomplete="off" spellcheck="false"></label><p class="tag">${t.secret[2]}</p><output class="cipher" id="d-cipher" for="d-secret" aria-live="off"></output><p>${t.safep} <a href="privacy/">${t.safel}</a></p></div>
<dl>${t.safe.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section class="limits" id="limits"><h2>${t.h2f}</h2><ul>${t.limits.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul><p>${t.limitn}</p></section>
<section class="get" id="get"><h2>${t.h2g}</h2><ol>${t.steps.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol><a class="btn" href="${ZIP}">${t.cta}</a><p>${t.stepn}</p></section>
</main>
<footer class="end"><div id="asleep"></div><p class="shh">${t.end}</p><p class="out">${t.links.map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}</p><small>${t.credits}</small></footer>
<script src="${r}autoplay.js" data-acento="#ff98a2" data-icono="#ffffff" data-fondo="#1d1012" defer></script>
<script type="module" src="${r}page.js"></script>
</body>
</html>
`; };

fs.mkdirSync(at(out + 'es/'), { recursive: true });
fs.writeFileSync(at(out + 'index.html'), page(T.en));
fs.writeFileSync(at(out + 'es/index.html'), page(T.es));
for (const [dir, lang] of [['privacy/', 'en'], ['es/privacy/', 'es']]) { fs.mkdirSync(at(out + dir), { recursive: true }); fs.writeFileSync(at(out + dir + 'index.html'), privacy(lang)); }
for (const [a, b] of [['page.js'], ['autoplay.js'], ['style.css'], ['../extension/ui/clavero.woff2', 'clavero.woff2'], ['../extension/ui/clavero-font-OFL.txt', 'clavero-font-OFL.txt'], ['../extension/ui/glass.js', 'lens.js'], ['../extension/ui/key.js', 'key.js'], ['../extension/ui/sound.js', 'sound.js'], ['../extension/lib/totp.js', 'totp.js'], ['../extension/icons/128.png', 'icon.png']])
  fs.copyFileSync(at(a), at(out + (b || a)));
fs.writeFileSync(at(out + '.nojekyll'), '');
