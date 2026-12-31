// What goes in each field of an identity: the same name, date or phone written the way this form asks for it.
(() => {
  const H = (globalThis.__hush ||= {});
  if (H.idValues) return;

  const plain = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[.,;:()'’\-/_*]+/g, ' ').replace(/\s+/g, ' ').trim();
  const uniq = (list) => [...new Set(list.filter(Boolean).map(String))];

  // "CO", "Colombia": every way to write the same country, the full name in the browser's language first.
  const langs = [navigator.language, 'es', 'en', 'pt', 'fr'];
  function countryCode(country) {
    const c = String(country || '').trim();
    if (/^[a-z]{2}$/i.test(c)) return c.toUpperCase();
    const all = langs.map((l) => new Intl.DisplayNames(l, { type: 'region', fallback: 'none' }));
    for (let a = 65; c && a < 91; a++) for (let b = 65; b < 91; b++) {
      const code = String.fromCharCode(a, b);
      if (all.some((d) => plain(d.of(code)) === plain(c))) return code;
    }
    return '';
  }
  function countryNames(country) {
    const code = countryCode(country);
    return code ? uniq([...langs.map((l) => new Intl.DisplayNames(l, { type: 'region', fallback: 'none' }).of(code)), code]) : uniq([country]);
  }

  const DIAL = { CO: 57, MX: 52, AR: 54, CL: 56, PE: 51, EC: 593, VE: 58, BO: 591, PY: 595, UY: 598, CR: 506, PA: 507, GT: 502, HN: 504, SV: 503, NI: 505, DO: 1, CU: 53, PR: 1, US: 1, CA: 1, ES: 34, PT: 351, BR: 55, FR: 33, IT: 39, DE: 49, GB: 44 };
  // The calling codes of one and two digits; every other one has three.
  const CODE = /^(1|7|2[07]|3[0-469]|4[013-9]|5[1-8]|6[0-6]|8[1246]|9[0-58]|\d{3})/;
  function phoneOf(raw, country) {
    const text = String(raw || '').trim(), digits = text.replace(/\D/g, '').replace(/^00/, '');
    const abroad = /^(\+|00)/.test(text), dial = abroad ? CODE.exec(digits)?.[0] || '' : String(DIAL[countryCode(country)] || '');
    return { text, dial, local: abroad ? digits.slice(dial.length) : digits };
  }

  function dateOf(s) {
    let m = /^\s*(\d{4})\D+(\d{1,2})\D+(\d{1,2})/.exec(s || '');
    if (m) return { y: m[1], m: +m[2], d: +m[3] };
    m = /^\s*(\d{1,2})\D+(\d{1,2})\D+(\d{4})/.exec(s || '');
    if (!m) return null;
    return +m[2] > 12 ? { y: m[3], m: +m[1], d: +m[2] } : { y: m[3], m: +m[2], d: +m[1] };
  }
  const two = (n) => String(n).padStart(2, '0');

  // Words that mean the same in a list of options.
  const SAME = [
    ['cedula de ciudadania', 'cedula', 'cc', 'c c', 'citizenship card'], ['cedula de extranjeria', 'ce', 'c e', 'foreigner id'], ['tarjeta de identidad', 'ti', 't i'],
    ['pasaporte', 'passport', 'pa', 'pp', 'passeport'], ['dni', 'documento nacional de identidad', 'national id', 'documento de identidad'], ['nie'], ['nit'], ['rut'], ['curp'], ['cpf'],
    ['masculino', 'hombre', 'male', 'man', 'm', 'h', 'homme', 'homem'], ['femenino', 'mujer', 'female', 'woman', 'f', 'femme', 'mulher', 'feminino'],
    ['no binario', 'non binary', 'nonbinary', 'otro', 'other', 'x', 'outro', 'autre'], ['sr', 'senor', 'mr', 'mister'], ['sra', 'senora', 'mrs'], ['srta', 'senorita', 'ms', 'miss'], ['dr', 'doctor'], ['dra', 'doctora'],
  ];
  const synonyms = (v) => uniq([v, ...(SAME.find((l) => l.includes(plain(v))) || [])]);

  // f: the fields this form has. One that asks for each surname apart gets them apart.
  function values(id, f) {
    const v = {}, full = (...a) => a.filter(Boolean).join(' ').trim();
    for (const [k, x] of Object.entries(id)) if (typeof x === 'string' && x.trim()) v[k] = [x.trim()];
    const names = (id.firstName || '').trim().split(/\s+/), sur = (id.lastName || '').trim().split(/\s+/);
    let i = 0;
    while (i < sur.length - 1 && /^(de|del|la|las|los|da|do|dos|van|von|di)$/i.test(sur[i])) i++;
    const sur1 = sur.slice(0, i + 1).join(' '), sur2 = sur.slice(i + 1).join(' ');
    const second = id.middleName || names.slice(1).join(' ');
    v.fullName = [full(id.firstName, id.middleName, id.lastName)];
    if (f.middleName) { v.firstName = [id.middleName ? id.firstName : names[0]]; v.middleName = [second]; }
    else if (f.firstName && /nombres|given names|first names/.test(H.hint(f.firstName))) v.firstName = [full(id.firstName, id.middleName)];
    v.lastName1 = [sur1]; v.lastName2 = [sur2];
    if (f.lastName2) v.lastName = [sur1];
    const street = /^(.*\D)\s+(\d+\s?[a-z]?)$/i.exec(id.address1 || '');
    if (f.streetNumber && street) { v.address1 = [street[1].replace(/[\s#,]+$/, '')]; v.streetNumber = [street[2]]; }
    else if (!f.address2) v.address1 = [[id.address1, id.address2, !f.address3 && id.address3].filter(Boolean).join(', ')];
    if (id.country) v.country = countryNames(id.country);
    if (id.nationality) v.nationality = uniq([id.nationality, ...countryNames(id.nationality)]);
    const tel = phoneOf(id.phone, id.country);
    if (tel.local) {
      v.phone = f.phoneCode ? [tel.local] : uniq([tel.text, tel.dial && `+${tel.dial}${tel.local}`, tel.local]);
      if (tel.dial) v.phoneCode = uniq([...(DIAL[countryCode(id.country)] == tel.dial ? countryNames(id.country) : []), '+' + tel.dial, tel.dial]);
    }
    const born = dateOf(id.birthDate);
    if (born) {
      const month = (l, style) => new Intl.DateTimeFormat(l, { month: style, timeZone: 'UTC' }).format(Date.UTC(2020, born.m - 1, 15));
      v.birthDay = [two(born.d), born.d];
      v.birthMonth = [two(born.m), born.m, ...langs.flatMap((l) => [month(l, 'long'), month(l, 'short')])];
      v.birthYear = [born.y];
    } else delete v.birthDate;
    for (const k of ['gender', 'docType', 'title']) if (v[k]) v[k] = synonyms(v[k][0]);
    for (const k in v) if (!(v[k] = uniq(v[k])).length) delete v[k];
    return v;
  }

  const digitsOnly = (el) => el.type === 'number' || el.inputMode === 'numeric' || /^\^?(\[0-9\]|\\d)/.test(el.pattern || '');
  function fits(el, s) {
    if (el.maxLength > 0 && s.length > el.maxLength) return false;
    try { return !el.pattern || new RegExp(`^(?:${el.pattern})$`, 'v').test(s); } catch { return true; }
  }

  // The way this input takes it: the first form that fits its length and its pattern.
  function write(el, key, list) {
    if (key === 'birthDate') {
      const b = dateOf(list[0]), hint = `${el.placeholder || ''} ${H.hint(el)}`.toLowerCase();
      if (el.type === 'date') return `${b.y}-${two(b.m)}-${two(b.d)}`;
      const sep = /[dmya]([/.\-\s])[dmya]/.exec(el.placeholder?.toLowerCase() || '')?.[1] || '/';
      const parts = /(y{4}|a{4}).{0,3}mm/.test(hint) ? [b.y, two(b.m), two(b.d)] : /mm.{0,3}dd/.test(hint) ? [two(b.m), two(b.d), b.y] : [two(b.d), two(b.m), b.y];
      const text = parts.join(sep);
      return el.maxLength === 8 ? parts.join('') : text;
    }
    if (key === 'birthMonth' && !digitsOnly(el) && !(el.maxLength > 0 && el.maxLength < 4) && /name|nombre/.test(H.hint(el))) return list[2];
    if (key === 'phoneCode') return list.find((s) => /^\+?\d+$/.test(s) && fits(el, s)) || '';
    if (key === 'country' && el.maxLength === 2) return list.at(-1);
    const all = digitsOnly(el) && /^(phone|ssn|postalCode|streetNumber)$/.test(key) ? [...list.map((s) => s.replace(/\D/g, ''))].reverse() : list;
    return all.find((s) => fits(el, s)) || (key === 'phone' ? all.at(-1) : all[0]);
  }

  // The option that means one of these. options: [{value, text}]
  function pick(options, list, key) {
    const w = list.map(plain).filter(Boolean), o = options.map((x) => ({ x, v: plain(x.value), t: plain(x.text) })).filter((x) => x.t || x.v);
    const by = (test) => { for (const s of w) { const hit = o.find((c) => test(c, s)); if (hit) return hit.x; } };
    const dial = key === 'phoneCode' && list.find((s) => /^\d+$/.test(s));
    const coded = dial && o.filter((c) => new RegExp(`(^|\\D)${dial}(\\D|$)`).test(`${c.x.text} ${c.x.value}`));
    if (coded?.length) return (coded.find((c) => w.some((s) => s.length > 3 && c.t.includes(s))) || coded.find((c) => w.includes(c.v)) || coded[0]).x;
    const first = (s) => s.split(' ')[0];
    // The text before the value: some lists number the months from zero.
    return by((c, s) => c.t === s) || by((c, s) => c.v === s)
      || by((c, s) => s.length > 3 && c.t.length > 3 && (c.t.startsWith(s) || s.startsWith(c.t)))
      || by((c, s) => s.length > 4 && ` ${c.t} `.includes(` ${s} `))
      || by((c, s) => first(s).length > 4 && first(c.t) === first(s) && o.filter((y) => first(y.t) === first(s)).length === 1);
  }

  const es = /^es/i.test(navigator.language);
  const LABEL = { fullName: ['Nombre completo', 'Full name'], title: ['Tratamiento', 'Title'], firstName: ['Nombre', 'First name'], middleName: ['Segundo nombre', 'Middle name'], lastName: ['Apellidos', 'Last name'],
    lastName1: ['Primer apellido', 'First surname'], lastName2: ['Segundo apellido', 'Second surname'], email: ['Correo', 'Email'], phone: ['Teléfono', 'Phone'], docType: ['Tipo de documento', 'ID type'], ssn: ['Documento', 'ID number'],
    birthDate: ['Fecha de nacimiento', 'Date of birth'], gender: ['Género', 'Gender'], nationality: ['Nacionalidad', 'Nationality'], address1: ['Dirección', 'Address'], address2: ['Dirección 2', 'Address 2'], neighborhood: ['Barrio', 'Neighborhood'],
    city: ['Ciudad', 'City'], state: ['Departamento o estado', 'State'], postalCode: ['Código postal', 'Postal code'], country: ['País', 'Country'], company: ['Empresa', 'Company'], username: ['Usuario', 'Username'],
    passportNumber: ['Pasaporte', 'Passport'], licenseNumber: ['Licencia', 'Licence'] };
  const label = (k) => LABEL[k]?.[es ? 0 : 1] || k;
  const SECRET = ['ssn', 'passportNumber', 'licenseNumber'];
  // The whole identity as a list, to choose one piece of it.
  function pieces(id) {
    const v = values(id, {}), out = [];
    for (const k in LABEL) {
      if (!v[k] || (k === 'lastName1' && !v.lastName2)) continue;
      out.push({ id: k, name: label(k), username: SECRET.includes(k) ? '••••' + v[k][0].slice(-3) : v[k][0] });
    }
    for (const [name, value] of id.custom || []) out.push({ id: 'custom:' + name, name, username: value });
    return out;
  }

  Object.assign(H, { plain, idValues: values, idWrite: write, idPick: pick, idPieces: pieces, idLabel: label });
})();
