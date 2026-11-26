import { z } from 'zod';
import { PROJECT_STATUSES, THEME_MODES } from '../constants/brand';

export const ThemeModeSchema = z.enum(THEME_MODES);

export const ProjectStatusSchema = z.enum(PROJECT_STATUSES);

export const HealthResponseSchema = z.object({
  status: z.enum(['ok', 'degraded']),
  service: z.string().min(1),
  phase: z.string().min(1),
  timestamp: z.string().datetime(),
  integrations: z.object({
    database: z.enum(['pending_phase_2', 'connected']),
    mediaAssets: z.literal('local_static'),
    crmBoundary: z.literal('deferred_external'),
  }),
});
