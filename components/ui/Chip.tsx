import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { PressableScale } from './PressableScale';
import { AppText } from './AppText';
import type { IconComponent } from './types';

interface ChipProps {
  label: string;
  active?: boolean;
  onPress?: () => void;
  icon?: IconComponent;
  size?: 'sm' | 'md';
}

export function Chip({ label, active = false, onPress, icon: Icon, size = 'md' }: ChipProps) {
  const colors = useThemeColors();
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole="button"
      style={[
        styles.chip,
        {
          height: size === 'sm' ? 30 : 36,
          paddingHorizontal: size === 'sm' ? spacing.md : spacing.lg,
          backgroundColor: active ? colors.accent : colors.surface,
          borderColor: active ? colors.accent : colors.border,
        },
      ]}
    >
      <View style={styles.row}>
        {Icon ? (
          <Icon
            color={active ? colors.accentInk : colors.textSecondary}
            size={14}
            strokeWidth={2.3}
          />
        ) : null}
        <AppText
          variant={size === 'sm' ? 'small' : 'bodyStrong'}
          color={active ? colors.accentInk : colors.textSecondary}
          style={styles.label}
        >
          {label}
        </AppText>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.pill,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  label: {
    fontSize: 13,
  },
});
