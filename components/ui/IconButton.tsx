import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { PressableScale } from './PressableScale';
import type { IconComponent } from './types';

interface IconButtonProps {
  icon: IconComponent;
  onPress: () => void;
  accessibilityLabel: string;
  size?: number;
  variant?: 'surface' | 'ghost' | 'accent' | 'outline';
  badge?: boolean;
  disabled?: boolean;
  iconColor?: string;
}

export function IconButton({
  icon: Icon,
  onPress,
  accessibilityLabel,
  size = 42,
  variant = 'surface',
  badge = false,
  disabled = false,
  iconColor,
}: IconButtonProps) {
  const colors = useThemeColors();

  const background =
    variant === 'accent'
      ? colors.accent
      : variant === 'surface'
        ? colors.surface
        : variant === 'outline'
          ? 'transparent'
          : 'transparent';
  const borderColor = variant === 'outline' ? colors.border : 'transparent';

  return (
    <PressableScale
      onPress={onPress}
      disabled={disabled}
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.button,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: background,
          borderColor,
          borderWidth: variant === 'outline' ? 1 : 0,
        },
        disabled && styles.disabled,
      ]}
    >
      <Icon
        color={iconColor ?? (variant === 'accent' ? colors.accentInk : colors.textPrimary)}
        size={size * 0.44}
        strokeWidth={2.2}
      />
      {badge ? <View style={[styles.badge, { backgroundColor: colors.accent }]} /> : null}
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 11,
    width: 7,
    height: 7,
    borderRadius: 4,
  },
});
