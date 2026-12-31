// The three ways in. The popup and the page of the start show the same ones.
import { h, icon, googleButton, mark } from './ui.js';

// face: the big key that turns into the one of each door.
export function start(go, face = mark(true)) {
  // The key of the door you look at: each one has its own cut, like each account.
  const door = (name, button) => {
    for (const e of ['pointerenter', 'focus']) button.addEventListener(e, () => face.cut(name));
    for (const e of ['pointerleave', 'blur']) button.addEventListener(e, () => face.cut('Clavero'));
    return button;
  };
  const wide = (name, ic, title, text, to) => door(name, h('button', { type: 'button', class: 'btn door', on: { click: () => go(to) } }, icon(ic), h('span', null, h('strong', null, title), text && h('small', null, text))));
  return [face, h('div', { class: 'gate start' },
    h('div', { class: 'brand' }, h('h1', { tabindex: '-1' }, 'Elige cómo entrar'),
      h('p', { class: 'muted' }, 'Con cuenta, tus llaves te siguen a otro equipo, cifradas. Si ya tienes una copia, Clavero la encuentra.')),
    door('Google', googleButton('Continuar con Google', () => go('#google'))),
    wide('Correo', 'mail', 'Continuar con mi correo', '', '#correo'),
    h('div', { class: 'or', 'aria-hidden': 'true' }, 'o sin cuenta'),
    wide('Este equipo', 'laptop', 'Usar solo en este equipo', 'Nada sale de tu computador.', '#local'))];
}
