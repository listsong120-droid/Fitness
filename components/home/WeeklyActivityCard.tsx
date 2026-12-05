import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { BarChart } from '@/components/charts/BarChart';
import { progressValue } from '@/utils/metrics';
import type { ChartDatum } from '@/types/workout';

interface WeeklyActivityCardProps {
  data: ChartDatum[];
  completed: number;
  goal: number;
  minutes: number;
}

export function WeeklyActivityCard({ data, completed, goal, minutes }: WeeklyActivityCardProps) {
  const colors = useThemeColors();
  return (
    <Card>
      <View style={styles.header}>
        <View>
          <AppText variant="h3">This week</AppText>
          <AppText variant="small" tone="secondary" style={styles.subtitle}>
            {Math.round(minutes)} active minutes
          </AppText>
        </View>
        <View style={styles.count}>
          <AppText variant="h1" tone="accent">
            {completed}
          </AppText>
          <AppText variant="small" tone="secondary">
            / {goal} workouts
          </AppText>
        </View>
      </View>

      <BarChart data={data} height={128} unit="min" />

      <View style={styles.footer}>
        <View style={styles.goalRow}>
          <AppText variant="small" tone="secondary">
            Weekly goal
          </AppText>
          <AppText variant="small" color={colors.textPrimary}>
            {Math.round(progressValue(completed, goal) * 100)}%
          </AppText>
        </View>
        <ProgressBar progress={progressValue(completed, goal)} height={6} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  subtitle: {
    marginTop: 1,
  },
  count: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  footer: {
    marginTop: spacing.md,
    gap: 6,
  },
  goalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});
