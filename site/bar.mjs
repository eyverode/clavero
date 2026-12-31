// The header of the web: a key. Its bow opens the ring with every section, and its teeth are cut for the one you are reading.
export const REPO = 'https://github.com/eyverode/clavero';
const T = {
  en: { menu: 'Menu', code: 'Code', star: 'Star', source: 'Source code', about: 'Free, MIT licence. Read it, change it, report a bug.', bugs: 'Report a bug', privacy: 'Privacy', film: 'Film', get: 'Get Clavero', stars: 'stars on GitHub',
    nav: [['try', 'Try it'], ['codes', 'Codes'], ['speed', 'Speed'], ['safe', 'Safety'], ['limits', 'Limits']] },
  es: { menu: 'Menú', code: 'Código', star: 'Estrella', source: 'Código fuente', about: 'Gratis, con licencia MIT. Léelo, cámbialo o avisa de un fallo.', bugs: 'Avisar de un fallo', privacy: 'Privacidad', film: 'Película', get: 'Descargar', stars: 'estrellas en GitHub',
    nav: [['try', 'Pruébalo'], ['codes', 'Códigos'], ['speed', 'Velocidad'], ['safe', 'Seguridad'], ['limits', 'Límites']] },
};
const CAT = '<svg viewBox="0 0 16 16" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.20.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.20-.82 2.20-.82.44 1.10.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.20 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"/></svg>';
const STAR = '<svg class="st" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M8 .8l2.20 4.60 5 .7-3.60 3.50.9 5L8 12.20l-4.50 2.40.9-5L.8 6.10l5-.7z"/></svg>';

// home: where the sections live. here: true when this page is the one with them.
export function bar({ lang, home, here, other, otherHref, privacy }) {
  const t = T[lang], to = id => `${here ? '' : home}#${id}`;
  const all = [...t.nav.slice(0, 2), ['film', t.film], ...t.nav.slice(2), ['get', t.get]];
  return `<header class="keybar" id="keybar" data-star="${t.star}" data-stars="${t.stars}">
<svg class="shaft" aria-hidden="true"><path/></svg>
<button class="bow" type="button" popovertarget="ring" aria-label="${t.menu}"><i></i><i></i></button>
<a class="logo" href="${home}">Clavero</a>
<nav aria-label="Clavero">${t.nav.map(([id, n]) => `<a href="${to(id)}">${n}</a>`).join('')}</nav>
<a class="code" href="${REPO}" aria-label="${t.source}">${CAT}${STAR}<b data-count>${t.star}</b></a>
<a class="tongue" href="${otherHref}" hreflang="${other}" lang="${other}">${other === 'es' ? 'Español' : 'English'}</a>
<a class="grab" href="${to('get')}">${t.get}</a>
</header>
<div class="ring" id="ring" popover aria-label="${t.menu}">
<div class="fan" aria-hidden="true"></div>
<nav aria-label="${t.menu}">${all.map(([id, n]) => `<a href="${to(id)}" data-key="${n}">${n}</a>`).join('')}<a href="${privacy}" data-key="${t.privacy}">${t.privacy}</a></nav>
<aside><a class="repo" href="${REPO}">${CAT}<span><b>${t.source}</b> eyverode/clavero</span><em>${STAR}<b data-count>${t.star}</b></em></a><p>${t.about}</p>
<p class="more"><a href="${REPO}/issues">${t.bugs}</a><a href="${otherHref}" hreflang="${other}" lang="${other}">${other === 'es' ? 'Español' : 'English'}</a></p></aside>
</div>`;
}
