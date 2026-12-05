import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ChevronRight, Clock, Dumbbell, Flame } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import { SmartImage } from '@/components/ui/SmartImage';
import { FavoriteButton } from './FavoriteButton';
import type { Workout } from '@/types/workout';

interface WorkoutCardProps {
  workout: Workout;
  onPress: () => void;
}

/** Full-width result row used in the workout library. */
export function WorkoutCard({ workout, onPress }: WorkoutCardProps) {
  const colors = useThemeColors();
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={`${workout.title}, ${workout.durationMin} minutes, ${workout.difficulty}`}
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}
    >
      <SmartImage source={workout.image} style={styles.thumb} />
      <View style={styles.body}>
        <View style={styles.titleRow}>
          <AppText variant="h3" numberOfLines={1} style={styles.title}>
            {workout.title}
          </AppText>
          <ChevronRight color={colors.textMuted} size={17} strokeWidth={2.2} />
        </View>
        <AppText variant="small" tone="secondary" numberOfLines={1} style={styles.muscles}>
          {workout.muscles.join(' · ')}
        </AppText>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Clock color={colors.accent} size={12} strokeWidth={2.4} />
            <AppText variant="small" tone="secondary">
              {workout.durationMin}m
            </AppText>
          </View>
          <View style={styles.metaItem}>
            <Flame color={colors.accent} size={12} strokeWidth={2.4} />
            <AppText variant="small" tone="secondary">
              {workout.calories} kcal
            </AppText>
          </View>
          <View style={styles.metaItem}>
            <Dumbbell color={colors.accent} size={12} strokeWidth={2.4} />
            <AppText variant="small" tone="secondary">
              {workout.difficulty}
            </AppText>
          </View>
        </View>
      </View>
      <View style={styles.favorite}>
        <FavoriteButton workoutId={workout.id} size={34} variant="ghost" />
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.sm,
  },
  thumb: {
    width: 88,
    height: 88,
    borderRadius: radius.md,
  },
  body: {
    flex: 1,
    paddingVertical: 2,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  title: {
    flex: 1,
  },
  muscles: {
    marginTop: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  favorite: {
    alignSelf: 'flex-start',
  },
});
