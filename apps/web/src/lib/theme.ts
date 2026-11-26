import type { ThemeMode } from '@annya/shared';
import { DEFAULT_THEME, THEME_STORAGE_KEY } from '../config/theme';

export type ThemePreference = ThemeMode | 'system';

export function isValidThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function isValidThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

/**
 * Resolves the active ThemeMode while honoring the Phase 1 contract:
 * 1. A saved explicit user selection ('light' or 'dark') is never overridden by system preference.
 * 2. When the user has not explicitly selected a theme (null/undefined/'system'/malformed),
 *    follow the OS prefers-color-scheme state if dark, otherwise default to Light.
 */
export function resolveActiveTheme(options: {
  savedPreference: string | null | undefined;
  systemPrefersDark: boolean;
}): ThemeMode {
  const { savedPreference, systemPrefersDark } = options;

  if (isValidThemeMode(savedPreference)) {
    return savedPreference;
  }

  return systemPrefersDark ? 'dark' : DEFAULT_THEME;
}

/**
 * Generates a compact blocking inline script for <head> to prevent
 * initial-load FOUC (flash of unstyled/wrong theme) before React hydrates.
 */
export function getNoFlashThemeScript(): string {
  return `(function(){try{var k=${JSON.stringify(
    THEME_STORAGE_KEY,
  )};var s=localStorage.getItem(k);var m=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var t=(s==='light'||s==='dark')?s:(m?'dark':${JSON.stringify(
    DEFAULT_THEME,
  )});var r=document.documentElement;if(t==='dark'){r.classList.add('dark');}else{r.classList.remove('dark');}r.setAttribute('data-theme',t);}catch(e){}})();`;
}
