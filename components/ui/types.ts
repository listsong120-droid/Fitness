import type { ComponentType } from 'react';

/** Shape shared by every Lucide icon used in the app. */
export type IconComponent = ComponentType<{
  color?: string;
  size?: number;
  strokeWidth?: number;
}>;
