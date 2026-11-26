export const PROVISIONAL_BRAND_COLORS = {
  primaryNavy: '#174783',
  primaryGreen: '#75BD29',
  offWhite: '#F5F7FA',
  darkSlate: '#172B45',
} as const;

export const THEME_MODES = ['light', 'dark'] as const;

export const PROJECT_STATUSES = [
  'UPCOMING',
  'ONGOING',
  'READY_TO_MOVE',
  'COMPLETED',
] as const;

export const BREAKPOINTS = {
  xs: 360,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1440,
} as const;

export const MOTION_DURATION_MS = {
  instant: 120,
  fast: 180,
  standard: 320,
  deliberate: 520,
  cinematic: 800,
} as const;
