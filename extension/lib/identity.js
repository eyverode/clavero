// What Bitwarden's identity has no room for. It is kept as custom fields with these names, so an export or a return trip loses nothing.
export const ID_EXTRA = [['birthDate', 'Fecha de nacimiento'], ['gender', 'Género'], ['docType', 'Tipo de documento'], ['nationality', 'Nacionalidad'], ['neighborhood', 'Barrio']];
// Never given to a page without a click.
const PRIVATE = ['ssn', 'passportNumber', 'licenseNumber', 'username', 'birthDate', 'docType'];
const plain = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();
const ALIAS = { birthDate: /^(birth ?da(y|te)|date of birth|nacimiento|cumpleanos)$/, gender: /^(gender|sexo?)$/, docType: /^(document type|id type)$/, nationality: /^nationality$/, neighborhood: /^(neighbou?rhood|colonia)$/ };
const extraOf = f => ID_EXTRA.find(([k, label]) => plain(f.name) === plain(label) || ALIAS[k].test(plain(f.name)))?.[0];
export const isExtra = (item, f) => item.type === 4 && !!extraOf(f);

// Reads and writes those fields as if they were keys of the identity.
export const extras = item => new Proxy({}, {
  get: (_, k) => item.fields?.find(f => extraOf(f) === k)?.value ?? undefined,
  set: (_, k, value) => {
    const list = item.fields ||= [], at = list.findIndex(f => extraOf(f) === k);
    if (!value) { if (at >= 0) list.splice(at, 1); }
    else if (at >= 0) list[at].value = value;
    else list.push({ name: ID_EXTRA.find(x => x[0] === k)[1], value, type: 0, linkedId: null });
    return true;
  },
});

// custom: the person's own fields, by name. Hidden ones stay out. open: only what a page may get without a click.
export function fullIdentity(item, open) {
  const more = extras(item), out = { ...item.identity };
  for (const [k] of ID_EXTRA) if (more[k]) out[k] = more[k];
  if (open) for (const k of PRIVATE) delete out[k];
  else out.custom = (item.fields || []).filter(f => f.type === 0 && f.name && f.value && !extraOf(f)).map(f => [f.name, f.value]);
  return out;
}

// Any piece of an identity that starts with what is being typed, for a field nobody recognizes.
export function typedValues(items, query) {
  const q = plain(query), out = [];
  if (q.length < 2) return out;
  for (const item of items) for (const [k, v] of Object.entries(fullIdentity(item, true))) {
    if (typeof v === 'string' && plain(v).startsWith(q) && !out.some(o => o.value === v)) out.push({ key: k, value: v });
  }
  return out.slice(0, 5);
}
