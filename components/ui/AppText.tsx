import React from 'react';
import { Text, type TextProps } from 'react-native';
import { textVariants, type TextVariant } from '@/constants/theme';
import { useThemeColors } from '@/providers/AppProvider';

export type TextTone = 'primary' | 'secondary' | 'muted' | 'accent' | 'error' | 'inverse';

interface AppTextProps extends TextProps {
  variant?: TextVariant;
  tone?: TextTone;
  center?: boolean;
  color?: string;
}

export function AppText({
  variant = 'body',
  tone = 'primary',
  center = false,
  color,
  style,
  ...rest
}: AppTextProps) {
  const colors = useThemeColors();
  const toneColor: Record<TextTone, string> = {
    primary: colors.textPrimary,
    secondary: colors.textSecondary,
    muted: colors.textMuted,
    accent: colors.accent,
    error: colors.error,
    inverse: colors.accentInk,
  };

  return (
    <Text
      allowFontScaling
      maxFontSizeMultiplier={1.3}
      {...rest}
      style={[
        textVariants[variant],
        { color: color ?? toneColor[tone] },
        center ? { textAlign: 'center' } : null,
        style,
      ]}
    />
  );
}
