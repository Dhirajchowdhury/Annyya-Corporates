import test from 'node:test';
import assert from 'node:assert/strict';
import { getNoFlashThemeScript, resolveActiveTheme } from './theme';

test('defaults to light theme when no preference is stored and OS does not prefer dark', () => {
  assert.equal(
    resolveActiveTheme({ savedPreference: null, systemPrefersDark: false }),
    'light',
  );
  assert.equal(
    resolveActiveTheme({ savedPreference: undefined, systemPrefersDark: false }),
    'light',
  );
});

test('respects OS dark preference when user has not explicitly selected a theme', () => {
  assert.equal(
    resolveActiveTheme({ savedPreference: null, systemPrefersDark: true }),
    'dark',
  );
  assert.equal(
    resolveActiveTheme({ savedPreference: undefined, systemPrefersDark: true }),
    'dark',
  );
});

test('never overrides a saved user theme selection with system preference', () => {
  assert.equal(
    resolveActiveTheme({ savedPreference: 'light', systemPrefersDark: true }),
    'light',
  );
  assert.equal(
    resolveActiveTheme({ savedPreference: 'dark', systemPrefersDark: false }),
    'dark',
  );
});

test('follows OS preference when user explicitly selects system mode', () => {
  assert.equal(
    resolveActiveTheme({ savedPreference: 'system', systemPrefersDark: true }),
    'dark',
  );
  assert.equal(
    resolveActiveTheme({ savedPreference: 'system', systemPrefersDark: false }),
    'light',
  );
});

test('falls back safely on malformed stored preference values', () => {
  assert.equal(
    resolveActiveTheme({ savedPreference: 'invalid-value', systemPrefersDark: false }),
    'light',
  );
  assert.equal(
    resolveActiveTheme({ savedPreference: 'invalid-value', systemPrefersDark: true }),
    'dark',
  );
});

test('no-flash script references storage key, data-theme attribute, and dark class', () => {
  const script = getNoFlashThemeScript();
  assert.match(script, /annya-corporate-theme/);
  assert.match(script, /data-theme/);
  assert.match(script, /classList\.add\('dark'\)/);
});
