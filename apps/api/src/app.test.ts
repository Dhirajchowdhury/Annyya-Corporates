import test from 'node:test';
import assert from 'node:assert/strict';
import { HealthResponseSchema } from '@annya/shared';
import { loadApiEnv } from './config/env.js';
import { getHealthStatus } from './services/health.service.js';
import { AppError } from './utils/app-error.js';

test('loadApiEnv supplies safe development defaults', () => {
  const parsed = loadApiEnv({});
  assert.equal(parsed.API_PORT, 4000);
  assert.equal(parsed.NODE_ENV, 'development');
  assert.equal(parsed.CORS_ORIGIN, 'http://localhost:3000');
});

test('getHealthStatus conforms to shared HealthResponseSchema', () => {
  const payload = getHealthStatus();
  const validated = HealthResponseSchema.parse(payload);
  assert.equal(validated.service, 'annya-corporate-api');
  assert.equal(validated.integrations.crmBoundary, 'deferred_external');
});

test('AppError stores HTTP status, code, and optional details', () => {
  const err = new AppError(422, 'UNPROCESSABLE', 'Invalid fields', [{ path: 'email' }]);
  assert.equal(err.statusCode, 422);
  assert.equal(err.code, 'UNPROCESSABLE');
  assert.equal(err.message, 'Invalid fields');
  assert.deepEqual(err.details, [{ path: 'email' }]);
});
