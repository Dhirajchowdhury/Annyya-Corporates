export type ThemeMode = 'light' | 'dark';

export type ProjectStatus =
  | 'UPCOMING'
  | 'ONGOING'
  | 'READY_TO_MOVE'
  | 'COMPLETED';

export interface ProjectCardData {
  id: string;
  slug: string;
  title: string;
  locationLabel: string;
  categoryLabel: string;
  status: ProjectStatus;
  summary: string;
  isFlagship?: boolean;
  coverImageUrl?: string | null;
  coverImageAlt?: string;
}

export interface ApiHealthPayload {
  status: 'ok' | 'degraded';
  service: string;
  phase: string;
  timestamp: string;
  integrations: {
    database: 'pending_phase_2' | 'connected';
    mediaAssets: 'local_static';
    crmBoundary: 'deferred_external';
  };
}

export interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: unknown;
  };
}
