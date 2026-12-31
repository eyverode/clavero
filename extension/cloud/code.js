// What a person types or pastes while copying the recovery code: any case, spaces or dashes, and the
// letters that look like digits. Returns the six groups when the whole code is there, else one group.
export function readGroups(text) {
  const clean = t => t.toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1').replace(/[^0-9A-F]/g, '');
  const whole = /(?:^|\s)([0-9a-f]{6}(?:[\s-]*[0-9a-f]{6}){5})(?=\s|$)/i.exec(text)?.[1];
  return whole ? clean(whole).match(/.{6}/g) : [clean(text).slice(0, 6)];
}
