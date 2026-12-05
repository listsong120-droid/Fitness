import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Activity,
  CalendarCheck,
  Dumbbell,
  Flame,
  Medal,
  Scale,
  Star,
  Timer,
  TrendingUp,
  Trophy,
} from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { useProgress } from '@/hooks/useProgress';
import { formatShortDate, formatSessionDuration } from '@/utils/date';
import { progressValue } from '@/utils/metrics';
import { spacing, radius } from '@/constants/spacing';
import { TIME_RANGES } from '@/types/progress';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { StatCard } from '@/components/ui/StatCard';
import { BarChart } from '@/components/charts/BarChart';
import { LineChart } from '@/components/charts/LineChart';
import { WeightSheet } from '@/components/progress/WeightSheet';

export default function ProgressScreen() {
  const { colors } = useApp();
  const {
    range,
    setRange,
    sessions,
    profile,
    weekTotals,
    overallTotals,
    streak,
    weeklyActivity,
    minuteSeries,
    calorieSeries,
    weightSeries,
    records,
    achievements,
    latestWeight,
    weightDelta,
    weightUnit,
    toDisplay,
    toKg,
    logWeight,
    hasSessions,
  } = useProgress();
  const [weightOpen, setWeightOpen] = useState(false);

  const recentSessions = sessions.slice(0, 5);
  const rangeLabel = range === 7 ? 'week' : range === 30 ? 'month' : '90 days';

  return (
    <ScrollScreen>
      <View style={styles.header}>
        <AppText variant="label" tone="accent">
          Analytics
        </AppText>
        <AppText variant="display" style={styles.title}>
          Progress
        </AppText>
        <AppText variant="small" tone="secondary">
          Every session is stored locally on this device.
        </AppText>
      </View>

      <View style={styles.statsGrid}>
        <View style={styles.statsRow}>
          <StatCard
            label="This week"
            value={`${weekTotals.workouts}`}
            unit={`/ ${profile.weeklyWorkoutGoal}`}
            icon={CalendarCheck}
            accent
          />
          <StatCard
            label="Total time"
            value={`${Math.round(overallTotals.minutes)}`}
            unit="min"
            icon={Timer}
            hint={`${Math.round(weekTotals.minutes)} min this week`}
          />
        </View>
        <View style={styles.statsRow}>
          <StatCard
            label="Calories"
            value={`${Math.round(overallTotals.calories)}`}
            unit="kcal"
            icon={Flame}
            hint="Estimated burn, all time"
          />
          <StatCard
            label="Streak"
            value={`${streak}`}
            unit={streak === 1 ? 'day' : 'days'}
            icon={Activity}
          />
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Weekly activity" subtitle="Minutes trained per day" />
        <Card>
          {hasSessions ? (
            <BarChart data={weeklyActivity} height={148} unit="min" />
          ) : (
            <EmptyState
              compact
              icon={Dumbbell}
              title="No sessions yet"
              description="Finish a workout and this week's activity will fill in automatically."
            />
          )}
        </Card>
      </View>

      <View style={styles.section}>
        <View style={styles.filterRow}>
          <SectionHeader title="Training load" subtitle={`Last ${rangeLabel}`} />
        </View>
        <SegmentedControl
          options={TIME_RANGES.map((value) => ({ label: `${value}d`, value }))}
          value={range}
          onChange={setRange}
        />
        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <AppText variant="h3">Workout duration</AppText>
            <Badge label={`${Math.round(minuteSeries.reduce((sum, point) => sum + point.value, 0))} min`} tone="neutral" />
          </View>
          {hasSessions ? (
            <LineChart data={minuteSeries} height={140} unit="min" area interactive />
          ) : (
            <AppText variant="small" tone="muted" style={styles.emptyChartText}>
              Duration trends appear once you have logged sessions.
            </AppText>
          )}
        </Card>
        <Card style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <AppText variant="h3">Calories burned</AppText>
            <Badge
              label={`${Math.round(calorieSeries.reduce((sum, point) => sum + point.value, 0))} kcal`}
              tone="neutral"
            />
          </View>
          {hasSessions ? (
            <LineChart data={calorieSeries} height={140} unit="kcal" area interactive />
          ) : (
            <AppText variant="small" tone="muted" style={styles.emptyChartText}>
              Burn per block is calculated from your saved sessions.
            </AppText>
          )}
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader
          title="Body weight"
          subtitle={
            latestWeight
              ? `${weightDelta === 0 ? 'Holding steady' : `${weightDelta > 0 ? '+' : ''}${weightDelta.toFixed(1)} ${weightUnit} since last log`}`
              : 'Track the trend, not the day'
          }
          actionLabel="Log weight"
          onAction={() => setWeightOpen(true)}
        />
        <Card>
          <View style={styles.weightHeader}>
            <View>
              <AppText variant="display" style={styles.weightValue}>
                {latestWeight ? `${toDisplay(latestWeight.weightKg).toFixed(1)}` : '—'}
                <AppText variant="h3" tone="secondary">
                  {latestWeight ? ` ${weightUnit}` : ''}
                </AppText>
              </AppText>
              <AppText variant="small" tone="secondary">
                {latestWeight
                  ? `Last logged ${formatShortDate(new Date(`${latestWeight.date}T12:00:00`))}`
                  : 'No entries yet'}
              </AppText>
            </View>
            <View style={[styles.scaleIcon, { backgroundColor: colors.accentSoft }]}>
              <Scale color={colors.accent} size={20} strokeWidth={2.2} />
            </View>
          </View>
          {weightSeries.length >= 2 ? (
            <LineChart
              data={weightSeries}
              height={132}
              zeroBased={false}
              unit={weightUnit}
              interactive
              valueFormatter={(value) => `${value.toFixed(1)} ${weightUnit}`}
            />
          ) : (
            <AppText variant="small" tone="muted" style={styles.emptyChartText}>
              Log at least two weights to see your trend line.
            </AppText>
          )}
          <Button
            label={latestWeight ? 'Update weight' : 'Log weight'}
            icon={Scale}
            variant="secondary"
            onPress={() => setWeightOpen(true)}
            style={styles.weightButton}
          />
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Personal records" subtitle="Your bests to date" />
        {records.length === 0 ? (
          <Card>
            <EmptyState
              compact
              icon={Trophy}
              title="Records start with one session"
              description="Complete a workout and your longest session, biggest burn and set records will appear here."
            />
          </Card>
        ) : (
          <View style={styles.recordsGrid}>
            {records.map((record) => (
              <View
                key={record.id}
                style={[styles.recordCard, { backgroundColor: colors.card, borderColor: colors.border }]}
              >
                <Trophy color={colors.accent} size={15} strokeWidth={2.2} />
                <AppText variant="h3" style={styles.recordValue}>
                  {record.value}
                </AppText>
                <AppText variant="label" tone="muted" style={styles.recordLabel}>
                  {record.label}
                </AppText>
                <AppText variant="small" tone="secondary" numberOfLines={1} style={styles.recordDetail}>
                  {record.detail}
                </AppText>
              </View>
            ))}
          </View>
        )}
      </View>

      <View style={styles.section}>
        <SectionHeader title="Achievements" subtitle="Milestones unlocked by training" />
        <View style={styles.achievementList}>
          {achievements.map((achievement) => {
            const icons = {
              first: Trophy,
              streak: Flame,
              ten: Medal,
              best: Star,
            } as const;
            const Icon = icons[achievement.id as keyof typeof icons] ?? Trophy;
            return (
              <View
                key={achievement.id}
                style={[
                  styles.achievementCard,
                  {
                    backgroundColor: achievement.unlocked ? colors.accentSoft : colors.card,
                    borderColor: achievement.unlocked ? colors.accentBorder : colors.border,
                  },
                ]}
              >
                <View style={styles.achievementRow}>
                  <View
                    style={[
                      styles.achievementIcon,
                      { backgroundColor: achievement.unlocked ? colors.accent : colors.surface },
                    ]}
                  >
                    <Icon
                      color={achievement.unlocked ? colors.accentInk : colors.textMuted}
                      size={16}
                      strokeWidth={2.2}
                    />
                  </View>
                  <View style={styles.flex}>
                    <AppText variant="bodyStrong">{achievement.title}</AppText>
                    <AppText variant="small" tone="secondary">
                      {achievement.description}
                    </AppText>
                  </View>
                  {achievement.unlocked ? <Badge label="Unlocked" tone="accent" /> : null}
                </View>
                <View style={styles.achievementProgress}>
                  <ProgressBar
                    progress={progressValue(achievement.progress, achievement.target)}
                    height={5}
                  />
                  <AppText variant="small" tone="muted" style={styles.achievementCount}>
                    {Math.min(achievement.progress, achievement.target)}/{achievement.target}
                  </AppText>
                </View>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Recent sessions" subtitle="Your training history" />
        {recentSessions.length === 0 ? (
          <Card>
            <EmptyState
              compact
              icon={TrendingUp}
              title="Nothing logged yet"
              description="Your finished workouts will be listed here with duration, sets and estimated burn."
            />
          </Card>
        ) : (
          <Card>
            {recentSessions.map((session, index) => (
              <View
                key={session.id}
                style={[
                  styles.sessionRow,
                  index < recentSessions.length - 1
                    ? { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }
                    : null,
                ]}
              >
                <View style={[styles.sessionIcon, { backgroundColor: colors.surface }]}>
                  <Dumbbell color={colors.accent} size={15} strokeWidth={2.2} />
                </View>
                <View style={styles.flex}>
                  <AppText variant="bodyStrong" numberOfLines={1}>
                    {session.workoutTitle}
                  </AppText>
                  <AppText variant="small" tone="secondary">
                    {formatShortDate(new Date(session.completedAt))} ·{' '}
                    {formatSessionDuration(session.durationSec)} · {session.setsCompleted} sets
                  </AppText>
                </View>
                <AppText variant="small" tone="secondary">
                  {session.calories} kcal
                </AppText>
              </View>
            ))}
          </Card>
        )}
      </View>

      <WeightSheet
        visible={weightOpen}
        onClose={() => setWeightOpen(false)}
        unit={weightUnit}
        initialValue={latestWeight ? Math.round(toDisplay(latestWeight.weightKg) * 10) / 10 : null}
        onSave={(value) => logWeight(toKg(value))}
      />
    </ScrollScreen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    paddingTop: spacing.sm,
    gap: 2,
  },
  title: {
    fontSize: 30,
  },
  statsGrid: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  section: {
    marginTop: spacing.xl,
  },
  filterRow: {
    marginBottom: spacing.md,
  },
  chartCard: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  chartHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  emptyChartText: {
    paddingVertical: spacing.lg,
    textAlign: 'center',
  },
  weightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  weightValue: {
    fontSize: 34,
  },
  scaleIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weightButton: {
    marginTop: spacing.md,
  },
  recordsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  recordCard: {
    width: '47.8%',
    flexGrow: 1,
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: 2,
  },
  recordValue: {
    marginTop: 4,
  },
  recordLabel: {
    fontSize: 9,
  },
  recordDetail: {
    marginTop: 2,
  },
  achievementList: {
    gap: spacing.sm,
  },
  achievementCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
  achievementRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  achievementIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  achievementProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  achievementCount: {
    fontSize: 11,
    minWidth: 34,
    textAlign: 'right',
  },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  sessionIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
