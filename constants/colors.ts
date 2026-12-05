/**
 * PULSE FITNESS color system.
 * Dark-first, high-contrast, with an electric lime accent.
 */

export const palette = {
  background: '#090B0A',
  oled: '#000000',
  card: '#141715',
  surface: '#1C211E',
  surfaceRaised: '#232925',
  accent: '#C6FF4D',
  accentInk: '#0A0F05',
  accentSoft: 'rgba(198, 255, 77, 0.14)',
  accentBorder: 'rgba(198, 255, 77, 0.32)',
  textPrimary: '#F5F7F3',
  textSecondary: '#939B93',
  textMuted: '#6B736C',
  border: '#272D29',
  borderStrong: '#37403A',
  error: '#FF5C5C',
  errorSoft: 'rgba(255, 92, 92, 0.14)',
  warning: '#FFB35C',
  info: '#7CC8FF',
  overlay: 'rgba(9, 11, 10, 0.72)',
  transparent: 'transparent',
  white: '#FFFFFF',
};

export type ThemeColors = typeof palette;

/** OLED variant keeps every accent but uses true black behind the UI. */
export const oledTheme: ThemeColors = {
  ...palette,
  background: palette.oled,
  card: '#0D0F0E',
  surface: '#151917',
  surfaceRaised: '#1C211E',
};

export type AppearanceMode = 'dark' | 'oled';
