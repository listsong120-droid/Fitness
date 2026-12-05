import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, Bell, CalendarCheck, Flame, Footprints, Timer, TrendingUp } from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { featuredWorkoutId, getWorkout, workouts } from '@/data/workouts';
import { quoteForDay } from '@/data/quotes';
import { DAILY_BURN_GOAL, DAILY_STEP_GOAL, demoStepsFor } from '@/constants/config';
import { spacing } from '@/constants/spacing';
import { formatLongDate, greetingFor, todayKey } from '@/utils/date';
import {
  buildWeeklyActivity,
  computeTotals,
  dailyActivityFor,
  progressValue,
  sessionsThisWeek,
} from '@/utils/metrics';
import { entriesForDate, totalsForEntries } from '@/services/nutritionService';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { HomeHeader } from '@/components/home/HomeHeader';
import { HeroWorkoutCard } from '@/components/home/HeroWorkoutCard';
import { ActivityRings } from '@/components/home/ActivityRings';
import { WeeklyActivityCard } from '@/components/home/WeeklyActivityCard';
import { QuickActions } from '@/components/home/QuickActions';
import { QuoteCard } from '@/components/home/QuoteCard';
import { WorkoutTile } from '@/components/workouts/WorkoutTile';
import { PressableScale } from '@/components/ui/PressableScale';
import type { Workout } from '@/types/workout';

export default function HomeScreen() {
  const router = useRouter();
  const { profile, sessions, active, nutrition, colors, startWorkout, discardActive } = useApp();
  const [quoteOffset, setQuoteOffset] = useState(0);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const featured = getWorkout(featuredWorkoutId) ?? workouts[0];
  const today = new Date();
  const weekSessions = useMemo(() => sessionsThisWeek(sessions), [sessions]);
  const weekTotals = useMemo(() => computeTotals(weekSessions), [weekSessions]);
  const activity = useMemo(() => dailyActivityFor(sessions, todayKey()), [sessions]);
  const steps = demoStepsFor(today);
  const weekly = useMemo(() => buildWeeklyActivity(sessions), [sessions]);
  const quote = useMemo(() => quoteForDay(quoteOffset), [quoteOffset]);
  const nutritionTotals = useMemo(
    () => totalsForEntries(entriesForDate(nutrition, todayKey())),
    [nutrition],
  );

  const recommended = useMemo(
    () => workouts.filter((workout) => workout.id !== featured.id).slice(0, 6),
    [featured.id],
  );

  const calorieGoal = Math.max(DAILY_BURN_GOAL, profile.preferredDurationMin * 10);
  const minuteGoal = profile.preferredDurationMin;
  const activeWorkout = active ? getWorkout(active.workoutId) : undefined;
  const activePercent = active && activeWorkout
    ? Math.round(
        (active.completedSets /
          Math.max(
            1,
            activeWorkout.exercises.reduce((sum, exercise) => sum + exercise.sets, 0),
          )) *
          100,
      )
    : 0;

  const openWorkout = (workout: Workout) => router.push(`/workout/${workout.id}`);

  const beginWorkout = (workout: Workout) => {
    if (active) {
      if (active.workoutId === workout.id) {
        router.push('/workout/active');
        return;
      }
      Alert.alert(
        'Workout in progress',
        `You have an unfinished ${activeWorkout?.title ?? 'session'}. Resume it or start this one instead?`,
        [
          { text: 'Resume', onPress: () => router.push('/workout/active') },
          {
            text: 'Start new',
            style: 'destructive',
            onPress: () => {
              discardActive();
              startWorkout(workout);
              router.push('/workout/active');
            },
          },
          { text: 'Cancel', style: 'cancel' },
        ],
      );
      return;
    }
    startWorkout(workout);
    router.push('/workout/active');
  };

  const notifications = [
    activeWorkout
      ? {
          icon: Timer,
          title: 'Session in progress',
          body: `${activeWorkout.title} is ${activePercent}% complete. Your progress is saved.`,
        }
      : {
          icon: CalendarCheck,
          title: "Today's session is ready",
          body: `${featured.title} · ${featured.durationMin} min · ${featured.difficulty}`,
        },
    {
      icon: Flame,
      title: `${weekSessions.length} of ${profile.weeklyWorkoutGoal} workouts this week`,
      body:
        weekSessions.length >= profile.weeklyWorkoutGoal
          ? 'Weekly goal complete. Everything from here is a bonus.'
          : `${profile.weeklyWorkoutGoal - weekSessions.length} sessions to hit your weekly goal.`,
    },
    {
      icon: Footprints,
      title: 'Daily movement',
      body: `${Math.round(activity.minutes)} active minutes logged today against a ${minuteGoal} minute target.`,
    },
    {
      icon: TrendingUp,
      title: 'Nutrition check-in',
      body: `${Math.round(nutritionTotals.calories)} of ${profile.dailyCalorieTarget} kcal logged today.`,
    },
  ];

  return (
    <ScrollScreen>
      <HomeHeader
        greeting={greetingFor(today)}
        name={profile.name}
        dateLabel={formatLongDate(today)}
        avatar={profile.avatar}
        onProfilePress={() => router.push('/profile')}
        onNotificationsPress={() => setNotificationsOpen(true)}
        hasNotification={Boolean(activeWorkout)}
      />

      <View style={styles.section}>
        {activeWorkout ? (
          <Card tone="accent" style={styles.resumeCard}>
            <View style={styles.resumeRow}>
              <View style={styles.flex}>
                <AppText variant="label" tone="accent">
                  Session paused
                </AppText>
                <AppText variant="h3" style={styles.resumeTitle} numberOfLines={1}>
                  {activeWorkout.title}
                </AppText>
                <AppText variant="small" tone="secondary">
                  {activePercent}% complete · tap to resume
                </AppText>
              </View>
              <ArrowRight color={colors.accent} size={20} strokeWidth={2.4} />
            </View>
          </Card>
        ) : null}

        <HeroWorkoutCard
          workout={featured}
          onStart={() => beginWorkout(featured)}
          onOpen={() => openWorkout(featured)}
        />
      </View>

      <View style={styles.section}>
        <SectionHeader title="Daily activity" subtitle="Today's movement snapshot" />
        <Card>
          <View style={styles.activityRow}>
            <ActivityRings
              calorieProgress={progressValue(activity.calories, calorieGoal)}
              minuteProgress={progressValue(activity.minutes, minuteGoal)}
              stepProgress={progressValue(steps, DAILY_STEP_GOAL)}
              centerValue={`${Math.round(
                progressValue(activity.calories, calorieGoal) * 100,
              )}%`}
              centerLabel="Daily goal"
            />
            <View style={styles.activityStats}>
              <ActivityStat
                color={colors.accent}
                label="Calories"
                value={`${activity.calories}`}
                unit={`/ ${calorieGoal} kcal`}
              />
              <ActivityStat
                color={colors.info}
                label="Active time"
                value={`${activity.minutes}`}
                unit={`/ ${minuteGoal} min`}
              />
              <ActivityStat
                color={colors.warning}
                label="Steps"
                value={steps.toLocaleString('en-US')}
                unit="/ 8,000"
              />
            </View>
          </View>
          <AppText variant="small" tone="muted" style={styles.demoNote}>
            Calories and active time come from your saved workouts. Steps are sample device data in
            this build.
          </AppText>
        </Card>
      </View>

      <View style={styles.section}>
        <WeeklyActivityCard
          data={weekly}
          completed={weekSessions.length}
          goal={profile.weeklyWorkoutGoal}
          minutes={weekTotals.minutes}
        />
      </View>

      <View style={styles.section}>
        <SectionHeader title="Quick actions" />
        <QuickActions
          onStartWorkout={() => router.push('/workouts')}
          onLogMeal={() => router.push('/nutrition/add-food')}
          onViewProgress={() => router.push('/progress')}
          onCreatePlan={() => router.push('/plan')}
        />
      </View>

      <View style={styles.section}>
        <SectionHeader
          title="Recommended for you"
          subtitle={`Tuned for ${profile.goal.toLowerCase()}`}
          actionLabel="See all"
          onAction={() => router.push('/workouts')}
          icon={ArrowRight}
        />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.carousel}
          style={styles.carouselWrap}
        >
          {recommended.map((workout) => (
            <WorkoutTile
              key={workout.id}
              workout={workout}
              onPress={() => openWorkout(workout)}
            />
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <QuoteCard quote={quote} onShuffle={() => setQuoteOffset((current) => current + 1)} />
      </View>

      <BottomSheet
        visible={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        title="Your pulse"
        subtitle="Updates generated from your local training data"
      >
        <View style={styles.notificationList}>
          {notifications.map((item, index) => (
            <View key={item.title} style={styles.notificationRow}>
              <View style={[styles.notificationIcon, { backgroundColor: colors.accentSoft }]}>
                <item.icon color={colors.accent} size={17} strokeWidth={2.2} />
              </View>
              <View style={styles.flex}>
                <AppText variant="bodyStrong">{item.title}</AppText>
                <AppText variant="small" tone="secondary" style={styles.notificationBody}>
                  {item.body}
                </AppText>
              </View>
              {index === 0 ? <Bell color={colors.textMuted} size={14} strokeWidth={2} /> : null}
            </View>
          ))}
        </View>
        <Button
          label="Start today's workout"
          onPress={() => {
            setNotificationsOpen(false);
            beginWorkout(featured);
          }}
          style={styles.notificationCta}
        />
      </BottomSheet>
    </ScrollScreen>
  );
}

function ActivityStat({
  color,
  label,
  value,
  unit,
}: {
  color: string;
  label: string;
  value: string;
  unit: string;
}) {
  return (
    <View style={styles.statRow}>
      <View style={[styles.statDot, { backgroundColor: color }]} />
      <View style={styles.flex}>
        <AppText variant="small" tone="secondary">
          {label}
        </AppText>
        <View style={styles.statValueRow}>
          <AppText variant="bodyStrong">{value}</AppText>
          <AppText variant="small" tone="muted" numberOfLines={1} style={styles.statUnit}>
            {unit}
          </AppText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  section: {
    marginTop: spacing.xl,
  },
  resumeCard: {
    marginBottom: spacing.md,
  },
  resumeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  resumeTitle: {
    marginVertical: 1,
  },
  activityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  activityStats: {
    flex: 1,
    gap: spacing.md,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  statDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginTop: 6,
  },
  statValueRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  statUnit: {
    fontSize: 11,
    flexShrink: 1,
  },
  demoNote: {
    marginTop: spacing.md,
    fontSize: 11,
    lineHeight: 16,
  },
  carouselWrap: {
    marginHorizontal: -spacing.lg,
  },
  carousel: {
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
    paddingVertical: 2,
  },
  notificationList: {
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  notificationRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
  },
  notificationIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationBody: {
    marginTop: 1,
  },
  notificationCta: {
    marginBottom: spacing.sm,
  },
});
