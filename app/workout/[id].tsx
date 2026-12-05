import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import {
  ArrowLeft,
  Clock,
  Dumbbell,
  Flame,
  Play,
  Signal,
  Timer,
  TriangleAlert,
} from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { getWorkout } from '@/data/workouts';
import { prescriptionLabel, equipmentLabel } from '@/services/workoutService';
import { spacing, radius } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { Screen } from '@/components/ui/Screen';
import { SmartImage } from '@/components/ui/SmartImage';
import { FavoriteButton } from '@/components/workouts/FavoriteButton';
import { useStartWorkout } from '@/hooks/useStartWorkout';
import type { IconComponent } from '@/components/ui/types';

export default function WorkoutDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { colors } = useApp();
  const insets = useSafeAreaInsets();
  const start = useStartWorkout();
  const workout = useMemo(() => getWorkout(id), [id]);

  if (!workout) {
    return (
      <Screen>
        <View style={styles.missing}>
          <TriangleAlert color={colors.error} size={30} strokeWidth={2} />
          <AppText variant="h2" center style={styles.missingTitle}>
            Workout not found
          </AppText>
          <AppText variant="small" tone="secondary" center>
            This session is no longer in the library.
          </AppText>
          <Button
            label="Browse workouts"
            onPress={() => router.replace('/workouts')}
            style={styles.missingButton}
          />
        </View>
      </Screen>
    );
  }

  const meta: { icon: IconComponent; label: string; value: string }[] = [
    { icon: Clock, label: 'Duration', value: `${workout.durationMin} min` },
    { icon: Signal, label: 'Level', value: workout.difficulty },
    { icon: Flame, label: 'Est. burn', value: `${workout.calories} kcal` },
    { icon: Dumbbell, label: 'Exercises', value: `${workout.exercises.length}` },
  ];

  return (
    <View style={[styles.root, { backgroundColor: colors.background }]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 128 + insets.bottom }}
      >
        <View style={styles.cover}>
          <SmartImage source={workout.image} style={styles.coverImage} />
          <LinearGradient
            colors={['rgba(9,11,10,0.65)', 'rgba(9,11,10,0.2)', 'rgba(9,11,10,0.98)']}
            locations={[0, 0.4, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View style={[styles.coverTop, { paddingTop: insets.top + spacing.sm }]}>
            <IconButton
              icon={ArrowLeft}
              onPress={() => router.back()}
              accessibilityLabel="Go back"
              variant="surface"
            />
            <FavoriteButton workoutId={workout.id} size={42} />
          </View>
          <View style={styles.coverContent}>
            <View style={styles.badgeRow}>
              <Badge label={workout.category} tone="accent" />
              {workout.isNew ? <Badge label="New" tone="outline" /> : null}
            </View>
            <AppText variant="display" style={styles.title}>
              {workout.title}
            </AppText>
            <AppText variant="small" tone="secondary">
              {workout.muscles.join(' · ')}
            </AppText>
          </View>
        </View>

        <View style={styles.body}>
          <Card padded={false} style={styles.metaGrid}>
            {meta.map((item, index) => (
              <View
                key={item.label}
                style={[
                  styles.metaCell,
                  index % 2 === 0 ? { borderRightWidth: 1, borderRightColor: colors.border } : null,
                  index < 2 ? { borderBottomWidth: 1, borderBottomColor: colors.border } : null,
                ]}
              >
                <item.icon color={colors.accent} size={16} strokeWidth={2.2} />
                <AppText variant="h3" style={styles.metaValue}>
                  {item.value}
                </AppText>
                <AppText variant="small" tone="muted" style={styles.metaLabel}>
                  {item.label}
                </AppText>
              </View>
            ))}
          </Card>

          <View style={styles.section}>
            <AppText variant="h2">Overview</AppText>
            <AppText variant="body" tone="secondary" style={styles.description}>
              {workout.description}
            </AppText>
            <View style={styles.muscleRow}>
              {workout.muscles.map((muscle) => (
                <Badge key={muscle} label={muscle} tone="neutral" />
              ))}
            </View>
            <View style={styles.equipmentRow}>
              <AppText variant="small" tone="secondary">
                Equipment
              </AppText>
              <AppText variant="bodyStrong">{equipmentLabel(workout)}</AppText>
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <AppText variant="h2">Exercise list</AppText>
              <AppText variant="small" tone="secondary">
                {workout.exercises.length} moves
              </AppText>
            </View>
            <View style={styles.exerciseList}>
              {workout.exercises.map((exercise, index) => (
                <View
                  key={exercise.id}
                  style={[styles.exerciseRow, { borderBottomColor: colors.border }]}
                >
                  <View style={styles.exerciseIndex}>
                    <AppText variant="label" tone="muted">
                      {`${index + 1}`.padStart(2, '0')}
                    </AppText>
                  </View>
                  <SmartImage source={exercise.image} style={styles.exerciseImage} />
                  <View style={styles.exerciseBody}>
                    <AppText variant="bodyStrong" numberOfLines={1}>
                      {exercise.name}
                    </AppText>
                    <AppText variant="small" tone="secondary" numberOfLines={1}>
                      {exercise.primaryMuscles.join(' · ')}
                    </AppText>
                    <View style={styles.exerciseMeta}>
                      <Badge label={prescriptionLabel(exercise)} tone="accent" />
                      <View style={styles.restChip}>
                        <Timer color={colors.textMuted} size={11} strokeWidth={2.2} />
                        <AppText variant="small" tone="muted" style={styles.restText}>
                          {exercise.restSec}s rest
                        </AppText>
                      </View>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <Card tone="accent" style={styles.coachCard}>
            <AppText variant="label" tone="accent">
              Coach note
            </AppText>
            <AppText variant="body" tone="secondary" style={styles.coachText}>
              Warm up for five minutes, leave one rep in reserve on every set, and stop a set if
              your form breaks. Quality reps build the adaptation.
            </AppText>
          </Card>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + spacing.md,
          },
        ]}
      >
        <View style={styles.footerInfo}>
          <AppText variant="small" tone="secondary">
            {workout.durationMin} min · {workout.exercises.length} exercises
          </AppText>
          <AppText variant="label" tone="muted">
            {workout.equipment.join(' + ')}
          </AppText>
        </View>
        <Button label="Start Workout" icon={Play} size="lg" onPress={() => start(workout)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  cover: {
    height: 360,
    justifyContent: 'flex-end',
  },
  coverImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
  },
  coverTop: {
    position: 'absolute',
    top: 0,
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  coverContent: {
    padding: spacing.lg,
    gap: spacing.sm,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  title: {
    fontSize: 34,
    lineHeight: 36,
  },
  body: {
    paddingHorizontal: spacing.lg,
    gap: spacing.xl,
  },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
  },
  metaCell: {
    width: '50%',
    padding: spacing.md,
    gap: 3,
  },
  metaValue: {
    fontSize: 15,
    marginTop: 2,
  },
  metaLabel: {
    fontSize: 11,
  },
  section: {
    gap: spacing.md,
  },
  description: {
    lineHeight: 23,
  },
  muscleRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  equipmentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#272D29',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exerciseList: {
    gap: 2,
  },
  exerciseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  exerciseIndex: {
    width: 20,
  },
  exerciseImage: {
    width: 58,
    height: 58,
    borderRadius: radius.md,
  },
  exerciseBody: {
    flex: 1,
    gap: 2,
  },
  exerciseMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 4,
  },
  restChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  restText: {
    fontSize: 11,
  },
  coachCard: {
    gap: 6,
  },
  coachText: {
    lineHeight: 21,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: spacing.md,
  },
  footerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  missing: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.sm,
  },
  missingTitle: {
    marginTop: spacing.sm,
  },
  missingButton: {
    marginTop: spacing.lg,
  },
});
