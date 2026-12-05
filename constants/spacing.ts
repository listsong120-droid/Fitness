/**
 * Spacing, radius and layout tokens.
 * All values are multiples of 4 so vertical rhythm stays consistent.
 */

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  pill: 999,
} as const;

export const layout = {
  screenPadding: spacing.lg,
  cardPadding: spacing.lg,
  sectionGap: spacing.xl,
  tabBarHeight: 64,
  maxContentWidth: 620,
} as const;

export const hitSlop = { top: 8, bottom: 8, left: 8, right: 8 } as const;
