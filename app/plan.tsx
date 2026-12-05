import React, { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Check, Sparkles, Target } from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { workouts } from '@/data/workouts';
import { DURATION_CHOICES, MAX_WEEKLY_GOAL, MIN_WEEKLY_GOAL } from '@/types/user';
import { WORKOUT_CATEGORIES, type WorkoutCategory } from '@/types/workout';
import { spacing, radius } from '@/constants/spacing';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { PressableScale } from '@/components/ui/PressableScale';
import { SmartImage } from '@/components/ui/SmartImage';
import { Stepper } from '@/components/ui/Stepper';

type Focus = WorkoutCategory | 'Balanced';

export default function PlanScreen() {
  const router = useRouter();
  const { profile, updateProfile, colors } = useApp();
  const existing = profile.plan;

  const [focus, setFocus] = useState<Focus>(existing?.focus ?? 'Balanced');
  const [days, setDays] = useState(existing?.daysPerWeek ?? profile.weeklyWorkoutGoal);
  const [duration, setDuration] = useState(existing?.durationMin ?? profile.preferredDurationMin);
  const [selectedIds, setSelectedIds] = useState<string[]>(existing?.workoutIds ?? []);

  const suggestions = useMemo(() => {
    const preferred = workouts.filter(
      (workout) => focus === 'Balanced' || workout.category === focus,
    );
    // Top up from the rest of the library when a focus has fewer sessions than days.
    const fallback = workouts.filter(
      (workout) => !preferred.some((item) => item.id === workout.id),
    );
    const byDuration = (a: (typeof workouts)[number], b: (typeof workouts)[number]) =>
      Math.abs(a.durationMin - duration) - Math.abs(b.durationMin - duration) ||
      a.title.localeCompare(b.title);
    return [...preferred.sort(byDuration), ...fallback.sort(byDuration)].slice(0, days);
  }, [days, duration, focus]);

  useEffect(() => {
    setSelectedIds(suggestions.map((workout) => workout.id));
  }, [suggestions]);

  const toggleWorkout = (id: string) => {
    setSelectedIds((current) => {
      if (current.includes(id)) {
        return current.length === 1 ? current : current.filter((item) => item !== id);
      }
      return [...current, id];
    });
  };

  const save = () => {
    updateProfile({
      plan: {
        daysPerWeek: days,
        durationMin: duration,
        focus,
        workoutIds: selectedIds,
        createdAt: new Date().toISOString(),
      },
      weeklyWorkoutGoal: days,
      preferredDurationMin: duration,
    });
    router.back();
  };

  return (
    <ScrollScreen>
      <View style={styles.header}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          variant="surface"
        />
        <View style={styles.flex}>
          <AppText variant="label" tone="accent">
            Planner
          </AppText>
          <AppText variant="h1" style={styles.title}>
            {existing ? 'Adjust your plan' : 'Create your plan'}
          </AppText>
        </View>
      </View>

      <Card style={styles.card}>
        <AppText variant="label" tone="secondary" style={styles.cardLabel}>
          Focus
        </AppText>
        <View style={styles.chipRow}>
          {(['Balanced', ...WORKOUT_CATEGORIES] as Focus[]).map((option) => (
            <Chip
              key={option}
              label={option}
              size="sm"
              active={focus === option}
              onPress={() => setFocus(option)}
            />
          ))}
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <Stepper
          label="Training days per week"
          value={days}
          min={MIN_WEEKLY_GOAL}
          max={MAX_WEEKLY_GOAL}
          formatValue={(value) => `${value} ${value === 1 ? 'day' : 'days'}`}
          onChange={setDays}
        />

        <AppText variant="label" tone="secondary" style={styles.cardLabel}>
          Session length
        </AppText>
        <View style={styles.chipRow}>
          {DURATION_CHOICES.map((option) => (
            <Chip
              key={option}
              label={`${option} min`}
              size="sm"
              active={duration === option}
              onPress={() => setDuration(option)}
            />
          ))}
        </View>
      </Card>

      <Card tone="accent" style={styles.summary}>
        <View style={styles.row}>
          <Target color={colors.accent} size={17} strokeWidth={2.2} />
          <AppText variant="bodyStrong" tone="accent">
            {days} sessions · {duration} min · {focus === 'Balanced' ? 'Full-body mix' : focus}
          </AppText>
        </View>
        <AppText variant="small" tone="secondary">
          Suggested from the workout library. Tap a session to include or exclude it. Your weekly
          target updates when you save.
        </AppText>
      </Card>

      <View style={styles.sectionHeader}>
        <AppText variant="h2">Suggested sessions</AppText>
        <Badge label={`${selectedIds.length} selected`} tone="neutral" />
      </View>

      <View style={styles.list}>
        {suggestions.map((workout) => {
          const selected = selectedIds.includes(workout.id);
          return (
            <PressableScale
              key={workout.id}
              onPress={() => toggleWorkout(workout.id)}
              accessibilityLabel={`${selected ? 'Remove' : 'Add'} ${workout.title}`}
              style={[
                styles.workoutRow,
                {
                  backgroundColor: selected ? colors.accentSoft : colors.card,
                  borderColor: selected ? colors.accentBorder : colors.border,
                },
              ]}
            >
              <SmartImage source={workout.image} style={styles.thumb} />
              <View style={styles.flex}>
                <AppText variant="bodyStrong" numberOfLines={1}>
                  {workout.title}
                </AppText>
                <AppText variant="small" tone="secondary">
                  {workout.category} · {workout.durationMin} min · {workout.difficulty}
                </AppText>
              </View>
              <View
                style={[
                  styles.check,
                  {
                    backgroundColor: selected ? colors.accent : 'transparent',
                    borderColor: selected ? colors.accent : colors.borderStrong,
                  },
                ]}
              >
                {selected ? <Check color={colors.accentInk} size={12} strokeWidth={3} /> : null}
              </View>
            </PressableScale>
          );
        })}
      </View>

      <Button
        label={existing ? 'Update plan' : 'Save plan'}
        icon={Sparkles}
        size="lg"
        fullWidth
        onPress={save}
        style={styles.saveButton}
      />
      <AppText variant="small" tone="muted" center style={styles.note}>
        Plan preferences are stored locally. You can change them any time.
      </AppText>
    </ScrollScreen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  title: {
    fontSize: 26,
  },
  card: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  cardLabel: {
    fontSize: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
  },
  summary: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  list: {
    gap: spacing.sm,
  },
  workoutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  thumb: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
  },
  check: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    marginTop: spacing.xl,
  },
  note: {
    marginTop: spacing.sm,
    fontSize: 11,
  },
});
