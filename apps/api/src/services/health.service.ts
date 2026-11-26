import type { ApiHealthPayload } from '@annya/shared';

export function getHealthStatus(): ApiHealthPayload {
  return {
    status: 'ok',
    service: 'annya-corporate-api',
    phase: 'phase-1-foundation',
    timestamp: new Date().toISOString(),
    integrations: {
      database: 'pending_phase_2',
      mediaAssets: 'local_static',
      crmBoundary: 'deferred_external',
    },
  };
}
