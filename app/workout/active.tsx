import React, { useEffect } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Check,
  Flag,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Timer,
  X,
} from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { useActiveWorkout } from '@/hooks/useWorkout';
import { formatClock } from '@/utils/date';
import { spacing, radius } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { Screen } from '@/components/ui/Screen';
import { SmartImage } from '@/components/ui/SmartImage';
import { prescriptionLabel } from '@/services/workoutService';

export default function ActiveWorkoutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { colors, pending } = useApp();
  const {
    active,
    workout,
    exercise,
    upcoming,
    elapsed,
    restRemaining,
    setRemaining,
    isResting,
    isTiming,
    isPaused,
    percent,
    totalSets,
    isLastExercise,
    completeSet,
    startRest,
    skipRest,
    extendRest,
    startTimedSet,
    skipExercise,
    previousExercise,
    togglePause,
    finish,
    discardActive,
  } = useActiveWorkout();

  // The hook saves the session when the last set lands (including timed sets),
  // so route to the summary as soon as the active session ends.
  useEffect(() => {
    if (!active && pending) {
      router.replace('/workout/complete');
    }
  }, [active, pending, router]);

  if (!active || !workout || !exercise) {
    return (
      <Screen>
        <EmptyState
          icon={Timer}
          title="No session running"
          description="Start a workout from the library and your live session will appear here."
          actionLabel="Browse workouts"
          onAction={() => router.replace('/workouts')}
        />
      </Screen>
    );
  }

  const endWorkout = () => {
    if (active.completedSets === 0) {
      Alert.alert(
        'No sets completed',
        'There is nothing to save yet. Complete at least one set to record this session.',
        [
          { text: 'Keep going', style: 'cancel' },
          {
            text: 'Discard session',
            style: 'destructive',
            onPress: () => {
              discardActive();
              router.replace('/workouts');
            },
          },
        ],
      );
      return;
    }
    const session = finish();
    if (!session) return;
    router.replace('/workout/complete');
  };

  const promptFinish = () => {
    Alert.alert(
      'Finish workout?',
      `${percent}% of the session is complete. Your completed sets will be saved.`,
      [
        { text: 'Keep going', style: 'cancel' },
        { text: 'Finish', style: 'destructive', onPress: endWorkout },
      ],
    );
  };

  const continueLater = () => {
    Alert.alert(
      'Leave this workout?',
      'Your session and progress are saved on this device. You can resume from the home screen.',
      [
        { text: 'Stay', style: 'cancel' },
        { text: 'Leave', onPress: () => router.back() },
      ],
    );
  };

  const handleCompleteSet = () => {
    completeSet();
  };

  const handleSkip = () => {
    const finished = skipExercise();
    if (finished) {
      promptFinish();
    }
  };

  const setDots = Array.from({ length: exercise.sets }).map((_, index) => {
    const done = index < active.setIndex;
    const current = index === active.setIndex;
    return (
      <View
        key={index}
        style={[
          styles.setDot,
          {
            backgroundColor: done ? colors.accent : current ? colors.accentSoft : colors.surface,
            borderColor: current ? colors.accent : 'transparent',
            borderWidth: current ? 1 : 0,
          },
        ]}
      />
    );
  });

  const timedProgress = isTiming
    ? Math.max(0, setRemaining / Math.max(1, exercise.durationSec ?? 1))
    : 1;

  return (
    <Screen edges={['top', 'left', 'right']} style={styles.root}>
      <View style={styles.header}>
        <IconButton
          icon={X}
          onPress={continueLater}
          accessibilityLabel="Leave workout"
          variant="surface"
        />
        <View style={styles.headerCenter}>
          <AppText variant="label" tone="accent">
            {isPaused ? 'Paused' : 'In progress'}
          </AppText>
          <AppText variant="bodyStrong" numberOfLines={1}>
            {workout.title}
          </AppText>
        </View>
        <IconButton
          icon={isPaused ? Play : Pause}
          onPress={togglePause}
          accessibilityLabel={isPaused ? 'Resume workout' : 'Pause workout'}
          variant={isPaused ? 'accent' : 'surface'}
        />
      </View>

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: spacing.xxl }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.progressBlock}>
          <View style={styles.progressHeader}>
            <AppText variant="small" tone="secondary">
              {percent}% complete
            </AppText>
            <View style={styles.timerChip}>
              <Timer color={colors.accent} size={12} strokeWidth={2.4} />
              <AppText variant="small" tone="secondary">
                {formatClock(elapsed)}
              </AppText>
            </View>
          </View>
          <ProgressBar progress={percent / 100} height={6} />
          <View style={styles.progressFooter}>
            <AppText variant="small" tone="muted">
              Exercise {active.exerciseIndex + 1} of {workout.exercises.length}
            </AppText>
            <AppText variant="small" tone="muted">
              {active.completedSets} / {totalSets} sets
            </AppText>
          </View>
        </View>

        <View style={styles.exerciseCard}>
          <SmartImage source={exercise.image} style={styles.exerciseImage} />
          <View style={styles.exerciseImageOverlay}>
            <Badge label={`${`${active.exerciseIndex + 1}`.padStart(2, '0')} / ${`${workout.exercises.length}`.padStart(2, '0')}`} tone="neutral" />
            <Badge label={exercise.primaryMuscles[0]} tone="neutral" />
          </View>
        </View>

        <Card style={styles.exerciseInfo}>
          <View style={styles.exerciseHeader}>
            <View style={styles.flex}>
              <AppText variant="label" tone="accent">
                Current exercise
              </AppText>
              <AppText variant="h1" style={styles.exerciseName} numberOfLines={2}>
                {exercise.name}
              </AppText>
              <AppText variant="small" tone="secondary">
                {exercise.primaryMuscles.join(' · ')}
              </AppText>
            </View>
            <Badge
              label={`Set ${Math.min(active.setIndex + 1, exercise.sets)} / ${exercise.sets}`}
              tone="accent"
            />
          </View>

          <View style={styles.timerArea}>
            {exercise.durationSec ? (
              <ProgressRing
                progress={timedProgress}
                size={188}
                strokeWidth={11}
                color={isTiming ? colors.accent : colors.surfaceRaised}
                trackColor={colors.surface}
                duration={350}
              >
                <View style={styles.ringCenter}>
                  <AppText variant="display" style={styles.clock}>
                    {formatClock(isTiming ? setRemaining : exercise.durationSec)}
                  </AppText>
                  <AppText variant="label" tone="muted">
                    {isTiming ? 'remaining' : 'hold time'}
                  </AppText>
                </View>
              </ProgressRing>
            ) : (
              <View style={styles.repsArea}>
                <AppText variant="display" style={styles.reps}>
                  {exercise.reps ?? 10}
                </AppText>
                <AppText variant="label" tone="muted">
                  reps per set
                </AppText>
              </View>
            )}
            <View style={styles.setDots}>{setDots}</View>
            {exercise.durationSec && !isTiming ? (
              <Button
                label={isPaused ? 'Resume to start timer' : 'Start set timer'}
                variant="outline"
                size="sm"
                icon={Play}
                onPress={startTimedSet}
                disabled={isPaused}
              />
            ) : null}
          </View>

          <AppText variant="small" tone="secondary" center style={styles.cue}>
            {exercise.cue}
          </AppText>
        </Card>

        {upcoming ? (
          <View style={styles.upNext}>
            <AppText variant="label" tone="secondary">
              Up next
            </AppText>
            <Card style={styles.upNextCard}>
              <View style={styles.upNextRow}>
                <SmartImage source={upcoming.image} style={styles.upNextImage} />
                <View style={styles.flex}>
                  <AppText variant="bodyStrong" numberOfLines={1}>
                    {upcoming.name}
                  </AppText>
                  <AppText variant="small" tone="secondary">
                    {prescriptionLabel(upcoming)} · {upcoming.restSec}s rest
                  </AppText>
                </View>
                <Badge label={upcoming.primaryMuscles[0]} tone="neutral" />
              </View>
            </Card>
          </View>
        ) : (
          <Card tone="accent" style={styles.upNext}>
            <AppText variant="label" tone="accent">
              Final exercise
            </AppText>
            <AppText variant="body" tone="secondary" style={styles.finalText}>
              Complete this set to finish the session and see your summary.
            </AppText>
          </Card>
        )}

        {isPaused ? (
          <Card tone="surface" style={styles.pausedCard}>
            <View style={styles.pausedRow}>
              <Pause color={colors.accent} size={16} strokeWidth={2.4} />
              <AppText variant="small" tone="secondary" style={styles.flex}>
                Workout paused. Timers are frozen — resume when you are ready.
              </AppText>
            </View>
          </Card>
        ) : null}
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: Math.max(insets.bottom, spacing.md),
          },
        ]}
      >
        {isResting ? (
          <View style={[styles.restPanel, { backgroundColor: colors.accentSoft, borderColor: colors.accentBorder }]}>
            <ProgressRing
              progress={restRemaining / Math.max(1, active.restTotalSec)}
              size={64}
              strokeWidth={6}
              duration={400}
            >
              <AppText variant="bodyStrong" tone="accent" style={styles.restClock}>
                {formatClock(restRemaining)}
              </AppText>
            </ProgressRing>
            <View style={styles.flex}>
              <AppText variant="bodyStrong" tone="accent">
                Rest & recover
              </AppText>
              <AppText variant="small" tone="secondary">
                Breathe. Next set in {formatClock(restRemaining)}.
              </AppText>
            </View>
            <View style={styles.restActions}>
              <Button label="+15s" variant="secondary" size="sm" onPress={() => extendRest(15)} />
              <Button label="Skip" variant="ghost" size="sm" onPress={skipRest} />
            </View>
          </View>
        ) : null}

        <Button
          label="Complete Set"
          icon={Check}
          size="lg"
          fullWidth
          onPress={handleCompleteSet}
          disabled={isPaused}
        />

        <View style={styles.row}>
          <Button
            label="Start Rest"
            icon={Timer}
            variant="secondary"
            onPress={startRest}
            disabled={exercise.restSec <= 0 || isResting}
            style={styles.flex}
          />
          <Button
            label={isLastExercise ? 'Skip & Finish' : 'Skip Exercise'}
            icon={SkipForward}
            variant="secondary"
            onPress={handleSkip}
            style={styles.flex}
          />
        </View>

        <View style={styles.row}>
          <Button
            label="Previous"
            icon={SkipBack}
            variant="ghost"
            size="sm"
            onPress={previousExercise}
            disabled={active.exerciseIndex === 0}
            style={styles.flex}
          />
          <Button
            label={isPaused ? 'Resume' : 'Pause'}
            icon={isPaused ? Play : Pause}
            variant="ghost"
            size="sm"
            onPress={togglePause}
            style={styles.flex}
          />
          <Button
            label="Finish"
            icon={Flag}
            variant="danger"
            size="sm"
            onPress={promptFinish}
            style={styles.flex}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.md,
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  content: {
    paddingHorizontal: spacing.lg,
    gap: spacing.lg,
  },
  progressBlock: {
    gap: spacing.sm,
  },
  progressHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timerChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  progressFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  exerciseCard: {
    height: 190,
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
  exerciseImage: {
    width: '100%',
    height: '100%',
  },
  exerciseImageOverlay: {
    position: 'absolute',
    top: spacing.md,
    left: spacing.md,
    right: spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  exerciseInfo: {
    gap: spacing.md,
  },
  exerciseHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  exerciseName: {
    fontSize: 24,
    marginVertical: 2,
  },
  timerArea: {
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  ringCenter: {
    alignItems: 'center',
  },
  clock: {
    fontSize: 34,
  },
  repsArea: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  reps: {
    fontSize: 64,
    lineHeight: 68,
  },
  setDots: {
    flexDirection: 'row',
    gap: 6,
  },
  setDot: {
    width: 26,
    height: 6,
    borderRadius: 3,
  },
  cue: {
    lineHeight: 19,
  },
  upNext: {
    gap: spacing.sm,
  },
  upNextCard: {
    padding: spacing.sm,
  },
  upNextRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  upNextImage: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
  },
  finalText: {
    marginTop: 4,
  },
  pausedCard: {
    paddingVertical: spacing.md,
  },
  pausedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: spacing.sm,
  },
  restPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  restClock: {
    fontSize: 12,
  },
  restActions: {
    gap: 2,
    alignItems: 'flex-end',
  },
  row: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
