import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from './AppText';
import { PressableScale } from './PressableScale';

interface SegmentedControlProps<T extends string | number> {
  options: { label: string; value: T }[];
  value: T;
  onChange: (value: T) => void;
  compact?: boolean;
}

export function SegmentedControl<T extends string | number>({
  options,
  value,
  onChange,
  compact = false,
}: SegmentedControlProps<T>) {
  const colors = useThemeColors();
  return (
    <View style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <PressableScale
            key={String(option.value)}
            onPress={() => onChange(option.value)}
            accessibilityLabel={option.label}
            style={[
              styles.segment,
              compact && styles.compactSegment,
              active && { backgroundColor: colors.accent },
            ]}
          >
            <AppText
              variant="small"
              color={active ? colors.accentInk : colors.textSecondary}
              style={styles.label}
            >
              {option.label}
            </AppText>
          </PressableScale>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: radius.pill,
    borderWidth: 1,
    padding: 3,
  },
  segment: {
    flex: 1,
    height: 34,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactSegment: {
    height: 28,
    paddingHorizontal: spacing.md,
    flex: 0,
  },
  label: {
    fontSize: 12.5,
    fontFamily: 'Inter_600SemiBold',
  },
});
