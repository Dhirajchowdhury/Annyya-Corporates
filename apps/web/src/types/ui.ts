import type { ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text' | 'icon';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type BadgeTone = 'neutral' | 'navy' | 'green' | 'success' | 'warning' | 'error' | 'info';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type SectionSpacing = 'compact' | 'default' | 'spacious';
export type SectionSurface = 'canvas' | 'surface' | 'subtle' | 'contrast';

export interface DropdownOption {
  id: string;
  label: string;
  description?: string;
  href?: string;
  icon?: ReactNode;
  onSelect?: () => void;
}
