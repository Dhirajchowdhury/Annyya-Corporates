import { z } from 'zod';

const ApiEnvSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
});

export type ApiEnv = z.infer<typeof ApiEnvSchema>;

export function loadApiEnv(source: Record<string, string | undefined> = process.env): ApiEnv {
  return ApiEnvSchema.parse({
    NODE_ENV: source.NODE_ENV,
    API_PORT: source.API_PORT,
    CORS_ORIGIN: source.CORS_ORIGIN,
  });
}

export const env = loadApiEnv();
