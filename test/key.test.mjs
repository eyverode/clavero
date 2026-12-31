import test from 'node:test'; import assert from 'node:assert/strict'; import { teeth, keyPath } from '../extension/ui/key.js';
test('a name always cuts the same key, and no key is a bare rod', () => {
  const names = Array.from({ length: 2000 }, (_, i) => 'Cuenta ' + i), cuts = names.map(n => teeth(n).join(''));
  assert.deepEqual(teeth('Acme Mail'), teeth('Acme Mail'));
  assert.ok(new Set(cuts).size > 1900, 'too many equal keys: ' + new Set(cuts).size);
  for (const n of [...names, '', '?', '日本語', '🔑']) { assert.ok(teeth(n).filter(d => d > 1).length >= 3, n); assert.doesNotMatch(keyPath(n), /NaN|undefined/); }
});
