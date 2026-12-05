import React, { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, {
  Easing,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Award, Check, Home, Share2, TrendingUp } from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { formatDateKeyLong, formatSessionDuration } from '@/utils/date';
import { calculateStreak, computeTotals, sessionsThisWeek } from '@/utils/metrics';
import { spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ScrollScreen } from '@/components/ui/Screen';

export default function WorkoutCompleteScreen() {
  const router = useRouter();
  const { sessions, profile, pending, savePending, clearPending, colors } = useApp();
  const [saved, setSaved] = useState(false);
  const savedRef = useRef(false);
  const scale = useSharedValue(0.5);
  const pulse = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 11, stiffness: 130 });
    pulse.value = withRepeat(
      withTiming(1, { duration: 2200, easing: Easing.out(Easing.ease) }),
      -1,
      false,
    );
  }, [pulse, scale]);

  const badgeStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.35 * (1 - pulse.value),
    transform: [{ scale: 1 + pulse.value * 0.7 }],
  }));

  const leave = useCallback(
    (path: '/(tabs)' | '/(tabs)/progress') => {
      if (!savedRef.current) {
        savePending();
        savedRef.current = true;
      }
      clearPending();
      router.replace(path);
    },
    [clearPending, router, savePending],
  );

  // Android hardware back must not drop the athlete into the empty live screen.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      leave('/(tabs)');
      return true;
    });
    return () => subscription.remove();
  }, [leave]);

  // Never lose a finished session if the screen unmounts unexpectedly.
  useEffect(
    () => () => {
      if (!savedRef.current) savePending();
    },
    [savePending],
  );

  if (!pending) {
    return (
      <ScrollScreen>
        <EmptyState
          icon={Award}
          title="No summary to show"
          description="Finish a workout and your session summary will appear here with stats and progress."
          actionLabel="Browse workouts"
          onAction={() => router.replace('/workouts')}
        />
        <Button label="Back to home" variant="ghost" onPress={() => router.replace('/(tabs)')} />
      </ScrollScreen>
    );
  }

  const persist = () => {
    if (savedRef.current) return;
    savePending();
    savedRef.current = true;
    setSaved(true);
  };

  const weekSessions = sessionsThisWeek(sessions);
  const alreadyCounted = sessions.some((session) => session.id === pending.id);
  const weekCount = weekSessions.length + (alreadyCounted ? 0 : 1);
  const weekMinutes = computeTotals(weekSessions).minutes + (alreadyCounted ? 0 : pending.durationSec / 60);
  const projectedStreak = calculateStreak(
    alreadyCounted ? sessions : [...sessions, pending],
  );
  const completionRatio = pending.setsCompleted / Math.max(1, pending.totalSets);
  const message =
    completionRatio >= 1
      ? 'Every prescribed set, done. That is exactly how strength compounds.'
      : completionRatio >= 0.6
        ? 'Strong work. You moved real weight today — recovery starts now.'
        : 'Showing up is the hardest part, and you did it. Build on this tomorrow.';

  const stats = [
    { label: 'Duration', value: formatSessionDuration(pending.durationSec) },
    { label: 'Exercises', value: `${pending.exercisesCompleted}/${pending.totalExercises}` },
    { label: 'Calories', value: `${pending.calories} kcal` },
    { label: 'Sets', value: `${pending.setsCompleted}/${pending.totalSets}` },
  ];

  return (
    <ScrollScreen
      footer={
        <View style={styles.footer}>
          <Button
            label={saved ? 'Saved to history' : 'Save Workout'}
            icon={saved ? Check : Share2}
            size="lg"
            fullWidth
            onPress={persist}
            disabled={saved}
          />
          <View style={styles.footerRow}>
            <Button
              label="View Progress"
              icon={TrendingUp}
              variant="secondary"
              onPress={() => leave('/(tabs)/progress')}
              style={styles.flex}
            />
            <Button
              label="Back to Home"
              icon={Home}
              variant="ghost"
              onPress={() => leave('/(tabs)')}
              style={styles.flex}
            />
          </View>
        </View>
      }
    >
      <View style={styles.hero}>
        <Animated.View style={[styles.halo, { borderColor: colors.accent }, haloStyle]} />
        <Animated.View style={[styles.badge, { backgroundColor: colors.accent }, badgeStyle]}>
          <Check color={colors.accentInk} size={46} strokeWidth={3} />
        </Animated.View>
        <AppText variant="display" center style={styles.title}>
          Workout Complete!
        </AppText>
        <AppText variant="body" tone="secondary" center>
          {pending.workoutTitle}
        </AppText>
        <AppText variant="small" tone="muted" center style={styles.date}>
          {formatDateKeyLong(pending.date)}
        </AppText>
      </View>

      <Animated.View entering={FadeInDown.delay(120).duration(400)}>
        <Card style={styles.statsCard}>
          <View style={styles.statsGrid}>
            {stats.map((stat) => (
              <View key={stat.label} style={styles.statCell}>
                <AppText variant="h1" style={styles.statValue}>
                  {stat.value}
                </AppText>
                <AppText variant="label" tone="muted" style={styles.statLabel}>
                  {stat.label}
                </AppText>
              </View>
            ))}
          </View>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(220).duration(400)}>
        <Card tone="accent" style={styles.messageCard}>
          <View style={styles.messageRow}>
            <Award color={colors.accent} size={20} strokeWidth={2.2} />
            <AppText variant="bodyStrong" style={styles.flex}>
              {projectedStreak > 1 ? `${projectedStreak}-day streak` : 'New session banked'}
            </AppText>
          </View>
          <AppText variant="body" tone="secondary" style={styles.messageText}>
            {message}
          </AppText>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.delay(320).duration(400)}>
        <Card style={styles.weekCard}>
          <View style={styles.weekHeader}>
            <View>
              <AppText variant="h3">This week</AppText>
              <AppText variant="small" tone="secondary">
                {Math.round(weekMinutes)} active minutes
              </AppText>
            </View>
            <AppText variant="h2" tone="accent">
              {weekCount}/{profile.weeklyWorkoutGoal}
            </AppText>
          </View>
          <ProgressBar
            progress={weekCount / Math.max(1, profile.weeklyWorkoutGoal)}
            height={8}
          />
          <AppText variant="small" tone="secondary" style={styles.weekNote}>
            {weekCount >= profile.weeklyWorkoutGoal
              ? 'Weekly goal reached. Anything else this week is a bonus.'
              : `${profile.weeklyWorkoutGoal - weekCount} more session${
                  profile.weeklyWorkoutGoal - weekCount === 1 ? '' : 's'
                } to reach your weekly goal.`}
          </AppText>
        </Card>
      </Animated.View>
    </ScrollScreen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  hero: {
    alignItems: 'center',
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl,
  },
  halo: {
    position: 'absolute',
    top: spacing.xl,
    width: 118,
    height: 118,
    borderRadius: 59,
    borderWidth: 2,
  },
  badge: {
    width: 116,
    height: 116,
    borderRadius: 58,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 32,
    marginBottom: 4,
  },
  date: {
    marginTop: 4,
  },
  statsCard: {
    marginTop: spacing.sm,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: spacing.lg,
  },
  statCell: {
    width: '50%',
    alignItems: 'center',
    gap: 2,
  },
  statValue: {
    fontSize: 22,
  },
  statLabel: {
    fontSize: 10,
  },
  messageCard: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  messageText: {
    lineHeight: 21,
  },
  weekCard: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  weekHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  weekNote: {
    marginTop: -2,
  },
  footer: {
    gap: spacing.sm,
  },
  footerRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
});
