import React from 'react';
import { ActivityIndicator, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from './AppText';
import { PressableScale } from './PressableScale';
import type { IconComponent } from './types';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconComponent;
  iconRight?: IconComponent;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

const heights: Record<ButtonSize, number> = { sm: 38, md: 46, lg: 54 };

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  fullWidth = false,
  disabled = false,
  loading = false,
  style,
  accessibilityLabel,
}: ButtonProps) {
  const colors = useThemeColors();

  const background: Record<ButtonVariant, string> = {
    primary: colors.accent,
    secondary: colors.surfaceRaised,
    outline: colors.accentSoft,
    ghost: 'transparent',
    danger: colors.errorSoft,
  };
  const border: Record<ButtonVariant, string> = {
    primary: 'transparent',
    secondary: colors.border,
    outline: colors.accentBorder,
    ghost: 'transparent',
    danger: 'transparent',
  };
  const textColor: Record<ButtonVariant, string> = {
    primary: colors.accentInk,
    secondary: colors.textPrimary,
    outline: colors.accent,
    ghost: colors.textSecondary,
    danger: colors.error,
  };

  const iconSize = size === 'sm' ? 15 : 18;

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityLabel={accessibilityLabel ?? label}
      style={[
        styles.base,
        {
          height: heights[size],
          paddingHorizontal: size === 'sm' ? spacing.md : spacing.lg,
          backgroundColor: background[variant],
          borderColor: border[variant],
          opacity: disabled ? 0.45 : 1,
        },
        fullWidth && styles.fullWidth,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={textColor[variant]} size="small" />
      ) : (
        <View style={styles.row}>
          {Icon ? <Icon color={textColor[variant]} size={iconSize} strokeWidth={2.4} /> : null}
          <AppText
            variant={size === 'sm' ? 'small' : 'bodyStrong'}
            color={textColor[variant]}
            numberOfLines={1}
          >
            {label}
          </AppText>
          {IconRight ? (
            <IconRight color={textColor[variant]} size={iconSize} strokeWidth={2.4} />
          ) : null}
        </View>
      )}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullWidth: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
});
