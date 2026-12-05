import { oledTheme, palette, type ThemeColors } from './colors';
import { layout, radius, spacing } from './spacing';

/**
 * Inter is loaded in the root layout. Mapping weights to family names keeps
 * Android consistent (custom font weights are unreliable with RN font files).
 */
export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
  extrabold: 'Inter_800ExtraBold',
  black: 'Inter_900Black',
} as const;

export const textVariants = {
  display: {
    fontFamily: fonts.black,
    fontSize: 34,
    lineHeight: 38,
    letterSpacing: -1.2,
  },
  h1: {
    fontFamily: fonts.extrabold,
    fontSize: 26,
    lineHeight: 31,
    letterSpacing: -0.7,
  },
  h2: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.4,
  },
  h3: {
    fontFamily: fonts.bold,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: -0.2,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 15,
    lineHeight: 22,
  },
  bodyStrong: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    lineHeight: 22,
  },
  small: {
    fontFamily: fonts.medium,
    fontSize: 13,
    lineHeight: 18,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
    textTransform: 'uppercase' as const,
  },
  mono: {
    fontFamily: fonts.extrabold,
    fontSize: 44,
    lineHeight: 50,
    letterSpacing: -1,
  },
} as const;

export type TextVariant = keyof typeof textVariants;

export const theme = {
  colors: palette,
  spacing,
  radius,
  layout,
  fonts,
  text: textVariants,
  shadows: {
    card: {
      shadowColor: '#000000',
      shadowOpacity: 0.35,
      shadowRadius: 18,
      shadowOffset: { width: 0, height: 10 },
      elevation: 6,
    },
  },
  dark: true,
};

export type AppTheme = typeof theme;

export const appearanceThemes: Record<'dark' | 'oled', ThemeColors> = {
  dark: palette,
  oled: oledTheme,
};
