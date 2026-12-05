import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Clock, Dumbbell } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { PressableScale } from '@/components/ui/PressableScale';
import { SmartImage } from '@/components/ui/SmartImage';
import { FavoriteButton } from './FavoriteButton';
import type { Workout } from '@/types/workout';

interface WorkoutTileProps {
  workout: Workout;
  onPress: () => void;
  width?: number;
}

/** Compact artwork card used in horizontal carousels. */
export function WorkoutTile({ workout, onPress, width = 232 }: WorkoutTileProps) {
  const colors = useThemeColors();
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={`${workout.title}, ${workout.durationMin} minutes, ${workout.difficulty}`}
      style={[
        styles.card,
        { width, backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <View style={styles.imageWrap}>
        <SmartImage source={workout.image} style={styles.image} />
        <LinearGradient
          colors={['rgba(9,11,10,0)', 'rgba(9,11,10,0.82)']}
          style={styles.gradient}
        />
        <View style={styles.topRow}>
          <Badge label={workout.category} tone="accent" />
          <FavoriteButton workoutId={workout.id} size={32} />
        </View>
        <View style={styles.imageFooter}>
          <AppText variant="h3" numberOfLines={2} style={styles.title}>
            {workout.title}
          </AppText>
        </View>
      </View>
      <View style={styles.meta}>
        <View style={styles.metaItem}>
          <Clock color={colors.textSecondary} size={13} strokeWidth={2.2} />
          <AppText variant="small" tone="secondary">
            {workout.durationMin} min
          </AppText>
        </View>
        <View style={styles.metaItem}>
          <Dumbbell color={colors.textSecondary} size={13} strokeWidth={2.2} />
          <AppText variant="small" tone="secondary">
            {workout.muscles[0]}
          </AppText>
        </View>
        <AppText variant="small" tone="muted">
          ·
        </AppText>
        <AppText variant="small" tone="secondary">
          {workout.difficulty}
        </AppText>
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    overflow: 'hidden',
  },
  imageWrap: {
    height: 132,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  topRow: {
    position: 'absolute',
    top: spacing.sm,
    left: spacing.sm,
    right: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  imageFooter: {
    position: 'absolute',
    left: spacing.md,
    right: spacing.md,
    bottom: spacing.sm,
  },
  title: {
    fontSize: 16,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
});
