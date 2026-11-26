import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROVISIONAL_BRAND_COLORS,
  ThemeModeSchema,
  HealthResponseSchema,
} from '../index';

test('provisional brand colours match approved Phase 1 tokens', () => {
  assert.equal(PROVISIONAL_BRAND_COLORS.primaryNavy, '#174783');
  assert.equal(PROVISIONAL_BRAND_COLORS.primaryGreen, '#75BD29');
  assert.equal(PROVISIONAL_BRAND_COLORS.offWhite, '#F5F7FA');
  assert.equal(PROVISIONAL_BRAND_COLORS.darkSlate, '#172B45');
});

test('ThemeModeSchema accepts light and dark only', () => {
  assert.equal(ThemeModeSchema.parse('light'), 'light');
  assert.equal(ThemeModeSchema.parse('dark'), 'dark');
  assert.throws(() => ThemeModeSchema.parse('sepia'));
});

test('HealthResponseSchema validates standard API health contract', () => {
  const sample = {
    status: 'ok' as const,
    service: 'annya-corporate-api',
    phase: 'phase-1-foundation',
    timestamp: new Date().toISOString(),
    integrations: {
      database: 'pending_phase_2' as const,
      mediaAssets: 'local_static' as const,
      crmBoundary: 'deferred_external' as const,
    },
  };
  const parsed = HealthResponseSchema.parse(sample);
  assert.equal(parsed.status, 'ok');
});
