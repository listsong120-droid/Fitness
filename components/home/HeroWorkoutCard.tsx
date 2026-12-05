import React from 'react';
import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Clock, Dumbbell, Play, Signal } from 'lucide-react-native';
import { spacing, radius } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { PressableScale } from '@/components/ui/PressableScale';
import { SmartImage } from '@/components/ui/SmartImage';
import { FavoriteButton } from '@/components/workouts/FavoriteButton';
import type { Workout } from '@/types/workout';

interface HeroWorkoutCardProps {
  workout: Workout;
  onStart: () => void;
  onOpen: () => void;
}

export function HeroWorkoutCard({ workout, onStart, onOpen }: HeroWorkoutCardProps) {
  return (
    <View style={styles.card}>
      <PressableScale onPress={onOpen} accessibilityLabel={`Open ${workout.title}`} style={styles.pressable}>
        <SmartImage source={workout.image} style={styles.image} />
        <LinearGradient
          colors={['rgba(9,11,10,0.15)', 'rgba(9,11,10,0.55)', 'rgba(9,11,10,0.97)']}
          locations={[0, 0.45, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.topRow}>
          <View style={styles.badgeWrap}>
            <Badge label="Today's workout" tone="accent" />
          </View>
          <FavoriteButton workoutId={workout.id} size={38} />
        </View>

        <View style={styles.content}>
          <AppText variant="display" style={styles.title} numberOfLines={2}>
            {workout.title}
          </AppText>
          <View style={styles.metaRow}>
            <View style={styles.metaItem}>
              <Clock color="#C6FF4D" size={14} strokeWidth={2.4} />
              <AppText variant="small" tone="secondary">
                {workout.durationMin} min
              </AppText>
            </View>
            <View style={styles.dot} />
            <View style={styles.metaItem}>
              <Signal color="#C6FF4D" size={14} strokeWidth={2.4} />
              <AppText variant="small" tone="secondary">
                {workout.difficulty}
              </AppText>
            </View>
            <View style={styles.dot} />
            <View style={styles.metaItem}>
              <Dumbbell color="#C6FF4D" size={14} strokeWidth={2.4} />
              <AppText variant="small" tone="secondary">
                {workout.exercises.length} exercises
              </AppText>
            </View>
          </View>
          <Button
            label="Start Workout"
            icon={Play}
            onPress={onStart}
            size="lg"
            fullWidth
            style={styles.startButton}
          />
        </View>
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xxl,
    overflow: 'hidden',
    backgroundColor: '#141715',
    borderWidth: 1,
    borderColor: '#272D29',
  },
  pressable: {
    height: 348,
    justifyContent: 'flex-end',
  },
  image: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  topRow: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badgeWrap: {
    backgroundColor: 'rgba(9,11,10,0.55)',
    borderRadius: radius.pill,
  },
  content: {
    padding: spacing.lg,
    paddingTop: spacing.xxl,
  },
  title: {
    fontSize: 32,
    lineHeight: 34,
    marginBottom: spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.lg,
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  dot: {
    width: 3,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#6B736C',
  },
  startButton: {
    height: 52,
  },
});
