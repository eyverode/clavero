import test from 'node:test';
import assert from 'node:assert/strict';
import { readGroups } from '../extension/cloud/code.js';
const groups = ['A1B2C3', '000111', 'FFEEDD', '123456', 'ABCDEF', '0F0F0F'];
test('recovery code: the whole code in any shape', () => {
  for (const text of [groups.join('-'), groups.join(''), groups.join(' ').toLowerCase(), ' ' + groups.join('-') + '\n',
    'Clavero: código de recuperación\n\n' + groups.join('-') + '\n\n1  A1B2C3\n2  000111\n',
    'Clavero: código de recuperación\n\n' + groups.join('-') + '\n\n1  A1B2C3\n2  000111\n']) assert.deepEqual(readGroups(text), groups);
});
test('recovery code: one group, lookalike letters and leftovers', () => {
  assert.deepEqual(readGroups('a1-b2 c3'), ['A1B2C3']);
  assert.deepEqual(readGroups('OOO1Il'), ['000111']);
  assert.deepEqual(readGroups('a1b2c3d4'), ['A1B2C3']);
  assert.deepEqual(readGroups(''), ['']);
  assert.deepEqual(readGroups('zz'), ['']);
});
