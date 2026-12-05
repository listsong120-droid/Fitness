import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from './AppText';
import type { IconComponent } from './types';

interface StatCardProps {
  label: string;
  value: string;
  unit?: string;
  icon?: IconComponent;
  hint?: string;
  style?: StyleProp<ViewStyle>;
  accent?: boolean;
}

export function StatCard({ label, value, unit, icon: Icon, hint, style, accent = false }: StatCardProps) {
  const colors = useThemeColors();
  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: accent ? colors.accentSoft : colors.card,
          borderColor: accent ? colors.accentBorder : colors.border,
        },
        style,
      ]}
    >
      <View style={styles.topRow}>
        <AppText variant="label" tone="secondary" numberOfLines={1} style={styles.label}>
          {label}
        </AppText>
        {Icon ? <Icon color={accent ? colors.accent : colors.textMuted} size={15} strokeWidth={2.2} /> : null}
      </View>
      <View style={styles.valueRow}>
        <AppText variant="h1" color={accent ? colors.accent : colors.textPrimary}>
          {value}
        </AppText>
        {unit ? (
          <AppText variant="small" tone="secondary" style={styles.unit}>
            {unit}
          </AppText>
        ) : null}
      </View>
      {hint ? (
        <AppText variant="small" tone="muted" numberOfLines={1}>
          {hint}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 150,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md + 2,
    gap: 4,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  label: {
    flexShrink: 1,
    fontSize: 10,
  },
  valueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  unit: {
    fontSize: 12,
  },
});
