// The privacy page, in both languages. Every fact here has to match the extension: see marca/COORDINACION.md.
import { bar } from './bar.mjs';
export const P = {
  en: {
    path: 'privacy/', title: 'Clavero', desc: 'What Clavero keeps, where it goes and how to delete it.', h1: 'What Clavero knows about you', date: 'In force since version 1.0.0.',
    lead: 'With the cloud copy off, nothing: your vault stays on your computer and Clavero connects to nobody. It comes switched off.',
    parts: [
      ['If you turn on the cloud copy', ['Clavero encrypts your vault on your computer and then uploads it. That covers everything in it: passwords, codes, passkeys, cards, notes and the bin. Your settings, your files and your master password are not uploaded.', 'The copy goes to a hidden folder in your own Google Drive that only Clavero can open, and it uses your own space. You sign in with Google, and Clavero asks for that folder and nothing else: it cannot see your other files. It takes your master password, or your recovery code, to open the copy.', 'If you turned the copy on with Hush, the earlier name of Clavero, it stays in Firebase until you delete it. You can still open it, read-only, on its own website: it is decrypted in that browser and the session closes after two minutes without activity.']],
      ['What is stored', null, [['On your computer', 'the email and identifier of the Google account you chose, to use the same one next time, and a permission from Google that lasts an hour.'], ['In your Google Drive', 'the encrypted vault, in its last two versions, with the values needed to decrypt it once you type your master password or your recovery code, its size and the date of each change.'], ['With Google', 'your IP address and browser version, as with any other use of your account.'], ['In Firebase, only for copies made with Hush', 'the encrypted vault, an identifier, your email and, if you have them in Google, your name and photo.']]],
      ['Who can see it', ['The copy is in your Drive, so I cannot see it, nor your email, nor whether you use it. Google stores it but cannot read it, because it has neither your master password nor your recovery code. Copies made with Hush are in a Firebase project that I run, on servers in the United States: there I can see the list of accounts, their emails and when they were used, but not what is in the vault.', 'There are no ads, no analytics and no sale of data. It is not used to train anything.']],
      ['What somebody could do with a stolen copy', ['Whoever gets into your Google account could download the encrypted copy and try master passwords on it. Choose a long one, keep the recovery code off your computer and turn on two-step verification in Google.']],
      ['How to delete it', ['In Clavero: Settings, Copies, Manage, Delete the cloud copy. Your computer keeps its vault. You can also do it in Google Drive: Settings, Manage apps, Clavero, Delete hidden app data. To take the permission back, remove Clavero from the connections page of your Google account. For a copy made with Hush, another button deletes that account too, and Google removes its data from its live and backup systems within 180 days.']],
      ['On web pages', ['Clavero reads the forms on the pages you open so it can fill them in. That happens on your computer. When a page shows a QR code for two-step verification, Clavero offers to save it and reads the image only when you click. That image, and any Google Authenticator screenshots you choose, are processed there too and are not kept. Clavero does not use the camera.']],
      ['Questions', ['Write to eyverode@gmail.com, or open an issue in the repository without private data in it. If this page changes, its history is public there.']],
    ], links: [['How Firebase handles data', 'https://firebase.google.com/support/privacy'], ['Your Google connections', 'https://myaccount.google.com/connections'], ['Write an email', 'mailto:eyverode@gmail.com'], ['Open an issue', 'https://github.com/eyverode/clavero/issues']], back: 'Back to Clavero',
  },
  es: {
    path: 'privacy/', title: 'Clavero', desc: 'Qué guarda Clavero, a dónde va y cómo se borra.', h1: 'Lo que Clavero sabe de ti', date: 'Vale desde la versión 1.0.0.',
    lead: 'Con la copia en la nube apagada, nada: tu bóveda se queda en tu computador y Clavero no se conecta con nadie. Viene apagada.',
    parts: [
      ['Si activas la copia en la nube', ['Clavero cifra la bóveda en tu computador y después la sube. Va todo lo que hay dentro: contraseñas, códigos, passkeys, tarjetas, notas y la papelera. Tus ajustes, tus archivos y tu contraseña maestra no se suben.', 'La copia va a una carpeta oculta de tu propio Google Drive que solo Clavero puede abrir, y usa tu propio espacio. Entras con Google, y Clavero pide esa carpeta y nada más: no puede ver tus otros archivos. Para abrir la copia hace falta tu contraseña maestra o tu código de recuperación.', 'Si activaste la copia con Hush, el nombre anterior de Clavero, sigue en Firebase hasta que la borres. Todavía puedes abrirla, solo para leerla, en su propia web: se descifra en ese navegador y la sesión se cierra tras dos minutos sin actividad.']],
      ['Qué se guarda', null, [['En tu computador', 'el correo y el identificador de la cuenta de Google que elegiste, para usar la misma la próxima vez, y un permiso de Google que dura una hora.'], ['En tu Google Drive', 'la bóveda cifrada, en sus dos últimas versiones, con los valores que hacen falta para descifrarla cuando escribes tu contraseña maestra o tu código de recuperación, su tamaño y la fecha de cada cambio.'], ['En Google', 'tu dirección IP y la versión del navegador, como en cualquier otro uso de tu cuenta.'], ['En Firebase, solo para las copias hechas con Hush', 'la bóveda cifrada, un identificador, tu correo y, si los tienes en Google, tu nombre y tu foto.']]],
      ['Quién lo puede ver', ['La copia está en tu Drive, así que yo no puedo verla, ni tu correo, ni si la usas. Google la almacena, pero no puede leerla, porque no tiene tu contraseña maestra ni tu código de recuperación. Las copias hechas con Hush están en un proyecto de Firebase que administro yo, en servidores de Estados Unidos: ahí puedo ver la lista de cuentas, sus correos y cuándo se usaron, pero no lo que hay en la bóveda.', 'No hay anuncios ni analítica, y los datos no se venden. Tampoco se usan para entrenar nada.']],
      ['Qué podrían hacer con una copia robada', ['Quien entre en tu cuenta de Google podría descargar la copia cifrada y probar contraseñas maestras. Elige una larga, guarda el código de recuperación fuera del computador y activa la verificación en dos pasos de Google.']],
      ['Cómo se borra', ['En Clavero: Ajustes, Copias, Administrar, Borrar la copia de la nube. Tu computador conserva su bóveda. También puedes hacerlo en Google Drive: Configuración, Administrar aplicaciones, Clavero, Borrar datos ocultos de la aplicación. Para retirar el permiso, quita Clavero en la página de conexiones de tu cuenta de Google. Si la copia es de Hush, otro botón borra además esa cuenta, y Google borra sus datos de los sistemas activos y de respaldo en un plazo de 180 días.']],
      ['En las páginas web', ['Clavero lee los formularios de las páginas que abres para poder rellenarlos. Eso ocurre en tu computador. Cuando una página muestra un código QR de verificación en dos pasos, Clavero te ofrece guardarlo y solo lee la imagen cuando pulsas. Esa imagen, y las capturas de Google Authenticator que elijas, también se procesan ahí y no se guardan. Clavero no usa la cámara.']],
      ['Preguntas', ['Escribe a eyverode@gmail.com o abre un aviso en el repositorio, sin datos privados. Si esta página cambia, su historial es público allí.']],
    ], links: [['Cómo trata los datos Firebase', 'https://firebase.google.com/support/privacy'], ['Tus conexiones de Google', 'https://myaccount.google.com/connections'], ['Escribir un correo', 'mailto:eyverode@gmail.com'], ['Abrir un aviso', 'https://github.com/eyverode/clavero/issues']], back: 'Volver a Clavero',
  },
};
export const privacy = lang => { const t = P[lang], es = lang === 'es', r = es ? '../../' : '../', url = 'https://eyver.top/clavero/'; return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${t.title}</title><meta name="description" content="${t.desc}">
<link rel="canonical" href="${url}${es ? 'es/' : ''}privacy/"><link rel="alternate" hreflang="en" href="${url}privacy/"><link rel="alternate" hreflang="es" href="${url}es/privacy/">
<meta name="theme-color" content="#b3132b">
<link rel="icon" href="${r}icon.png"><link rel="stylesheet" href="${r}style.css">
</head>
<body class="plain">
${bar({ lang, home: '../', here: false, other: es ? 'en' : 'es', otherHref: es ? '../../privacy/' : '../es/privacy/', privacy: './' })}
<main id="main"><header><h1>${t.h1}</h1><p>${t.lead}</p><small>${t.date}</small></header>
${t.parts.map(([h, ps, list]) => `<section><h2>${h}</h2><div>${(ps || []).map(p => `<p>${p}</p>`).join('')}${list ? `<dl>${list.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}</div></section>`).join('\n')}
<p class="out">${t.links.map(([n, h]) => `<a href="${h}">${n}</a>`).join('')}<a href="../">${t.back}</a></p></main>
<script type="module" src="${r}bar.js"></script>
</body>
</html>
`; };
