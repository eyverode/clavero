import { test } from 'node:test';
import assert from 'node:assert/strict';
import { matchTyped, pickDefault, pickPriority, pickSignup, matchesUri } from '../extension/lib/match.js';

test('typing filters cards and identities', () => {
  const cards = [{ id: 'a', card: { number: '4111 1111 1111 1111', cardholderName: 'Ana Ruiz' } }, { id: 'b', card: { number: '5500000000000004' } }];
  const ids = [{ id: 'i', identity: { firstName: 'Ana', lastName: 'Ruiz', email: 'ana@x.co' } }];
  const run = (...a) => { const { found, exact } = matchTyped(...a); return [found.map(i => i.id).join(), exact?.id]; };
  assert.deepEqual(run(cards, 'card', 'number', '4111 1'), ['a', undefined]);
  assert.deepEqual(run(cards, 'card', 'number', '4111-1111-1111-1111'), ['a', 'a']);
  assert.deepEqual(run(cards, 'card', 'name', 'ana'), ['a', undefined]);
  assert.deepEqual(run(cards, 'card', 'code', '1'), ['', undefined]);
  assert.deepEqual(run(cards, 'card', 'number', 'x'), ['', undefined]);
  assert.deepEqual(run(ids, 'identity', 'email', 'ANA@'), ['i', undefined]);
  assert.deepEqual(run(ids, 'identity', 'fullName', 'ana ru'), ['i', undefined]);
});

test('priority users win in their order', () => {
  const items = ['zoe', 'eyver.a@x.co', 'work'].map((username, id) => ({ id, login: { username } }));
  assert.equal(pickDefault(items, { defaultUsers: ['work', 'eyver'] }).id, 2);
  assert.equal(pickDefault(items, { defaultUsers: ['nobody', '', 'EYVER'] }).id, 1);
  assert.equal(pickDefault(items, { defaultUsers: ['nobody'] }), null);
  assert.equal(pickPriority(items, ['nobody'], i => [i.login.username]), null);
});

test('the quick rejection never hides a match that parsing would find', () => {
  const page = 'https://www.example.com/login';
  for (const uri of ['EXAMPLE.COM', 'https://app.Example.com/x', 'https://ex%61mple.com', ' https://example.com ', 'https://exa\tmple.com', 'https://ｅxample.com']) assert.ok(matchesUri({ uri }, page), uri);
  for (const uri of ['https://example.org', 'https://notexample.com', 'https://example.com.evil.io', 'https://other.net/?u=example.com']) assert.ok(!matchesUri({ uri }, page), uri);
  assert.ok(matchesUri({ uri: 'https://ñandú.com' }, 'https://xn--and-6ma2c.com/'));
  assert.ok(matchesUri({ uri: 'http://2130706433' }, 'http://127.0.0.1/'));
  assert.ok(matchesUri({ uri: '^https://.*\\.com/', match: 4 }, page));
});

test('sign-up takes the first priority user without an account there', () => {
  const acc = u => ({ login: { username: u } });
  const items = ['ana@example.com', 'ana.dos@example.com'].map(acc), users = ['ana@example.com', 'ana.dos@example.com', 'anita'];
  const pick = (found, mail) => pickSignup(items, found.map(acc), users, mail);
  assert.equal(pick([], true).username, 'ana@example.com');
  assert.equal(pick(['ANA@example.com'], true).username, 'ana.dos@example.com');
  assert.equal(pick(['ana'], true).username, 'ana.dos@example.com', 'a bare name is the same person');
  assert.equal(pick(['ana@example.com', 'ana.dos@example.com'], false).username, 'anita');
  assert.equal(pick(['ana@example.com', 'ana.dos@example.com'], true), null, 'anita has no address, and nobody else is free');
  assert.equal(pick(['someone-else'], true).username, 'ana@example.com');
  assert.equal(pickSignup([acc('eyver@x.co')], [acc('eyver@x.co')], ['eyver'], true), null, 'a prefix owns its accounts');
  assert.equal(pickSignup(items, [], [], true).username, 'ana@example.com');
  assert.equal(pickSignup(items, [acc('x')], [], true), null);
});
