import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeConfiguredApiBase, resolveAppApiUrl } from './apiBase.ts';

test('normalizeConfiguredApiBase accepts http(s) origins and rejects invalid or non-http values', () => {
  assert.equal(
    normalizeConfiguredApiBase('https://astral-app.onrender.com/some/path'),
    'https://astral-app.onrender.com'
  );
  assert.equal(normalizeConfiguredApiBase('http://localhost:3000/'), 'http://localhost:3000');
  assert.equal(normalizeConfiguredApiBase('javascript:alert(1)'), '');
  assert.equal(normalizeConfiguredApiBase('   '), '');
  assert.equal(normalizeConfiguredApiBase(undefined), '');
});

test('resolveAppApiUrl preserves relative paths without configured base and prefixes when configured', () => {
  assert.equal(resolveAppApiUrl('/api/emotes?q=cat', ''), '/api/emotes?q=cat');
  assert.equal(resolveAppApiUrl('api/player-styles', null), '/api/player-styles');
  assert.equal(
    resolveAppApiUrl('/bot-proxy/api/season', 'https://astral-app.onrender.com/'),
    'https://astral-app.onrender.com/bot-proxy/api/season'
  );
  assert.equal(
    resolveAppApiUrl('https://pokeapi.co/api/v2/pokemon/1', 'https://astral-app.onrender.com'),
    'https://pokeapi.co/api/v2/pokemon/1'
  );
});
