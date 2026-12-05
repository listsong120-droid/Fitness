import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Apple, Dumbbell, Plus, TrendingUp } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import type { IconComponent } from '@/components/ui/types';

interface QuickActionsProps {
  onStartWorkout: () => void;
  onLogMeal: () => void;
  onViewProgress: () => void;
  onCreatePlan: () => void;
}

export function QuickActions({
  onStartWorkout,
  onLogMeal,
  onViewProgress,
  onCreatePlan,
}: QuickActionsProps) {
  const colors = useThemeColors();

  const actions: { label: string; hint: string; icon: IconComponent; onPress: () => void }[] = [
    { label: 'Start workout', hint: 'Pick a session', icon: Dumbbell, onPress: onStartWorkout },
    { label: 'Log a meal', hint: 'Track fuel', icon: Apple, onPress: onLogMeal },
    { label: 'View progress', hint: 'Charts & records', icon: TrendingUp, onPress: onViewProgress },
    { label: 'Create plan', hint: 'Set your week', icon: Plus, onPress: onCreatePlan },
  ];

  return (
    <View style={styles.grid}>
      {actions.map((action) => (
        <PressableScale
          key={action.label}
          onPress={action.onPress}
          accessibilityLabel={action.label}
          style={[
            styles.tile,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <View style={[styles.iconWrap, { backgroundColor: colors.accentSoft }]}>
            <action.icon color={colors.accent} size={17} strokeWidth={2.3} />
          </View>
          <AppText variant="bodyStrong" numberOfLines={1} style={styles.label}>
            {action.label}
          </AppText>
          <AppText variant="small" tone="muted" numberOfLines={1} style={styles.hint}>
            {action.hint}
          </AppText>
        </PressableScale>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  tile: {
    width: '47.8%',
    flexGrow: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md + 2,
    minHeight: 104,
    justifyContent: 'center',
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    fontSize: 14,
  },
  hint: {
    fontSize: 11,
    marginTop: 1,
  },
});
