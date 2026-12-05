import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Bell,
  ChevronRight,
  Dumbbell,
  Info,
  Pencil,
  Ruler,
  Settings,
  Shield,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { useProfile } from '@/hooks/useProfile';
import {
  calculateStreak,
  computeTotals,
  progressValue,
  sessionsThisWeek,
} from '@/utils/metrics';
import { formatMinutes } from '@/utils/date';
import { APP_VERSION } from '@/constants/config';
import { spacing, radius } from '@/constants/spacing';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Divider } from '@/components/ui/Divider';
import { IconButton } from '@/components/ui/IconButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SettingRow } from '@/components/ui/SettingRow';

export default function ProfileScreen() {
  const router = useRouter();
  const { favorites } = useApp();
  const { profile, sessions } = useProfile();
  const totals = computeTotals(sessions);
  const streak = calculateStreak(sessions);
  const weekCount = sessionsThisWeek(sessions).length;
  const appearanceLabel = profile.appearance === 'oled' ? 'OLED black' : 'Dark';

  return (
    <ScrollScreen>
      <View style={styles.topBar}>
        <AppText variant="label" tone="accent">
          Athlete
        </AppText>
        <View style={styles.topActions}>
          <IconButton
            icon={Pencil}
            onPress={() => router.push('/profile/edit')}
            accessibilityLabel="Edit profile"
            size={38}
            variant="surface"
          />
          <IconButton
            icon={Settings}
            onPress={() => router.push('/settings')}
            accessibilityLabel="Open settings"
            size={38}
            variant="surface"
          />
        </View>
      </View>

      <View style={styles.identity}>
        <Avatar source={profile.avatar} size={84} ring />
        <View style={styles.identityText}>
          <AppText variant="display" style={styles.name} numberOfLines={1}>
            {profile.name}
          </AppText>
          <View style={styles.badgeRow}>
            <Badge label={profile.level} tone="accent" />
            <Badge label={profile.goal} tone="neutral" />
          </View>
        </View>
      </View>

      <Card style={styles.statsCard}>
        <View style={styles.statItem}>
          <AppText variant="h1">{totals.workouts}</AppText>
          <AppText variant="label" tone="muted" style={styles.statLabel}>
            Workouts
          </AppText>
        </View>
        <View style={[styles.statDivider, { backgroundColor: '#272D29' }]} />
        <View style={styles.statItem}>
          <AppText variant="h1" tone="accent">
            {streak}
          </AppText>
          <AppText variant="label" tone="muted" style={styles.statLabel}>
            Day streak
          </AppText>
        </View>
        <View style={[styles.statDivider, { backgroundColor: '#272D29' }]} />
        <View style={styles.statItem}>
          <AppText variant="h1">{Math.round(totals.minutes)}</AppText>
          <AppText variant="label" tone="muted" style={styles.statLabel}>
            Minutes
          </AppText>
        </View>
      </Card>

      <View style={styles.section}>
        <SectionHeader
          title="Your plan"
          actionLabel={profile.plan ? 'Adjust' : 'Create'}
          onAction={() => router.push('/plan')}
        />
        <Card tone={profile.plan ? 'accent' : 'card'} style={styles.planCard}>
          {profile.plan ? (
            <>
              <View style={styles.planHeader}>
                <View>
                  <AppText variant="label" tone="accent">
                    Active plan
                  </AppText>
                  <AppText variant="h2" style={styles.planTitle}>
                    {profile.plan.focus === 'Balanced' ? 'Balanced training' : `${profile.plan.focus} focus`}
                  </AppText>
                </View>
                <View style={styles.planIcon}>
                  <Target color="#C6FF4D" size={20} strokeWidth={2.2} />
                </View>
              </View>
              <AppText variant="small" tone="secondary">
                {profile.plan.daysPerWeek} days per week · {profile.plan.durationMin} min sessions ·{' '}
                {profile.plan.workoutIds.length} workouts selected
              </AppText>
              <View style={styles.planProgress}>
                <View style={styles.planProgressRow}>
                  <AppText variant="small" tone="secondary">
                    This week
                  </AppText>
                  <AppText variant="small" color="#F5F7F3">
                    {weekCount} / {profile.weeklyWorkoutGoal}
                  </AppText>
                </View>
                <ProgressBar progress={progressValue(weekCount, profile.weeklyWorkoutGoal)} height={6} />
              </View>
            </>
          ) : (
            <>
              <AppText variant="h3">Build a week that fits you</AppText>
              <AppText variant="small" tone="secondary" style={styles.planEmpty}>
                Pick a focus, training days and session length. We will suggest workouts from the
                library and keep your weekly target in sync.
              </AppText>
              <Button
                label="Create workout plan"
                icon={Sparkles}
                variant="outline"
                onPress={() => router.push('/plan')}
                style={styles.planButton}
              />
            </>
          )}
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Training" />
        <Card padded={false} style={styles.listCard}>
          <View style={styles.listPadding}>
            <SettingRow
              icon={Target}
              title="Fitness goals"
              subtitle={`${profile.goal} · ${profile.level}`}
              onPress={() => router.push('/settings')}
              showChevron
            />
            <Divider />
            <SettingRow
              icon={Dumbbell}
              title="Workout preferences"
              subtitle={`${formatMinutes(profile.preferredDurationMin)} sessions · weekly goal ${profile.weeklyWorkoutGoal}`}
              onPress={() => router.push('/settings')}
              showChevron
            />
            <Divider />
            <SettingRow
              icon={Trophy}
              title="Saved workouts"
              subtitle={`${favorites.length} favorite${favorites.length === 1 ? '' : 's'}`}
              onPress={() =>
                router.push({ pathname: '/workouts', params: { favorites: '1' } })
              }
              showChevron
            />
          </View>
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Preferences" />
        <Card padded={false} style={styles.listCard}>
          <View style={styles.listPadding}>
            <SettingRow
              icon={Ruler}
              title="Units"
              value={`${profile.units.weight} · ${profile.units.height}`}
              onPress={() => router.push('/settings')}
              showChevron
            />
            <Divider />
            <SettingRow
              icon={Bell}
              title="Notifications"
              value={
                Object.values(profile.notifications).filter(Boolean).length === 3
                  ? 'All on'
                  : `${Object.values(profile.notifications).filter(Boolean).length} on`
              }
              onPress={() => router.push('/settings')}
              showChevron
            />
            <Divider />
            <SettingRow
              icon={Sparkles}
              title="Appearance"
              value={appearanceLabel}
              onPress={() => router.push('/settings')}
              showChevron
            />
          </View>
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="About & privacy" />
        <Card padded={false} style={styles.listCard}>
          <View style={styles.listPadding}>
            <SettingRow
              icon={Shield}
              title="Privacy settings"
              subtitle="All training data stays on this device"
              onPress={() => router.push('/settings')}
              showChevron
            />
            <Divider />
            <SettingRow
              icon={Info}
              title="About PULSE FITNESS"
              value={`v${APP_VERSION}`}
              onPress={() => router.push('/settings')}
              showChevron
            />
          </View>
        </Card>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.footer}>
        <AppText variant="small" tone="muted">
          PULSE FITNESS v{APP_VERSION} · local-first training companion
        </AppText>
        <ChevronRight color="#6B736C" size={12} strokeWidth={2} />
      </ScrollView>
    </ScrollScreen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.sm,
  },
  topActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
    marginTop: spacing.lg,
  },
  identityText: {
    flex: 1,
    gap: 6,
  },
  name: {
    fontSize: 28,
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  statsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  statLabel: {
    fontSize: 9,
  },
  statDivider: {
    width: 1,
    height: 34,
  },
  section: {
    marginTop: spacing.xl,
  },
  planCard: {
    gap: spacing.sm,
  },
  planHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  planTitle: {
    marginTop: 2,
  },
  planIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(198,255,77,0.14)',
  },
  planEmpty: {
    lineHeight: 19,
  },
  planButton: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
  },
  planProgress: {
    marginTop: spacing.sm,
    gap: 6,
  },
  planProgressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  listCard: {
    borderRadius: radius.xl,
  },
  listPadding: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 2,
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    marginTop: spacing.xl,
    paddingBottom: spacing.md,
    flexGrow: 1,
  },
});
