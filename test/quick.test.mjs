import test from 'node:test';
import assert from 'node:assert/strict';
import { pickEmail } from '../extension/lib/match.js';

const it = u => ({ type: 1, login: { username: u } });
test('pickEmail', () => {
  const v = [it('bob@example.com'), it('bob@example.com'), it('ana@example.com')];
  assert.equal(pickEmail(v, 'ana'), 'ana@example.com');
  assert.equal(pickEmail(v, 'zed'), 'bob@example.com');
  assert.equal(pickEmail([], 'ana'), '');
});
