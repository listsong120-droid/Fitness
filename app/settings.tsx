import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  ArrowLeft,
  Bell,
  Dumbbell,
  Flame,
  Info,
  Ruler,
  Shield,
  Sparkles,
  Target,
  Trash2,
} from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { APP_VERSION } from '@/constants/config';
import {
  DURATION_CHOICES,
  FITNESS_GOALS,
  FITNESS_LEVELS,
  MAX_CALORIE_TARGET,
  MAX_WEEKLY_GOAL,
  MIN_CALORIE_TARGET,
  MIN_WEEKLY_GOAL,
} from '@/types/user';
import { EQUIPMENT, type Equipment } from '@/types/workout';
import { spacing } from '@/constants/spacing';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { Divider } from '@/components/ui/Divider';
import { IconButton } from '@/components/ui/IconButton';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SegmentedControl } from '@/components/ui/SegmentedControl';
import { SettingRow } from '@/components/ui/SettingRow';
import { Stepper } from '@/components/ui/Stepper';

export default function SettingsScreen() {
  const router = useRouter();
  const { profile, updateProfile, resetAllData, colors } = useApp();

  const toggleEquipment = (equipment: Equipment) => {
    const next = profile.equipment.includes(equipment)
      ? profile.equipment.filter((item) => item !== equipment)
      : [...profile.equipment, equipment];
    updateProfile({ equipment: next });
  };

  const confirmReset = () => {
    Alert.alert(
      'Delete all local data?',
      'This removes your profile, workout history, favorites, nutrition entries and settings from this device. It cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete everything',
          style: 'destructive',
          onPress: () => {
            void resetAllData().then(() => router.replace('/onboarding'));
          },
        },
      ],
    );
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
            Preferences
          </AppText>
          <AppText variant="h1" style={styles.title}>
            Settings
          </AppText>
        </View>
      </View>

      <AppText variant="small" tone="muted" style={styles.saveNote}>
        Changes save automatically to this device.
      </AppText>

      <View style={styles.section}>
        <SectionHeader title="Training" subtitle="Goals and weekly structure" />
        <Card style={styles.card}>
          <AppText variant="label" tone="secondary" style={styles.cardLabel}>
            Fitness goal
          </AppText>
          <View style={styles.chipRow}>
            {FITNESS_GOALS.map((goal) => (
              <Chip
                key={goal}
                label={goal}
                size="sm"
                active={profile.goal === goal}
                onPress={() => updateProfile({ goal })}
              />
            ))}
          </View>

          <Divider />

          <AppText variant="label" tone="secondary" style={styles.cardLabel}>
            Fitness level
          </AppText>
          <View style={styles.chipRow}>
            {FITNESS_LEVELS.map((level) => (
              <Chip
                key={level}
                label={level}
                size="sm"
                active={profile.level === level}
                onPress={() => updateProfile({ level })}
              />
            ))}
          </View>
        </Card>

        <Card style={styles.card}>
          <Stepper
            label="Weekly workout goal"
            value={profile.weeklyWorkoutGoal}
            min={MIN_WEEKLY_GOAL}
            max={MAX_WEEKLY_GOAL}
            formatValue={(value) => `${value} ${value === 1 ? 'day' : 'days'}`}
            onChange={(value) => updateProfile({ weeklyWorkoutGoal: value })}
          />
          <Divider />
          <Stepper
            label="Daily calorie target"
            value={profile.dailyCalorieTarget}
            min={MIN_CALORIE_TARGET}
            max={MAX_CALORIE_TARGET}
            step={50}
            formatValue={(value) => `${value} kcal`}
            onChange={(value) => updateProfile({ dailyCalorieTarget: value })}
          />
          <AppText variant="small" tone="muted" style={styles.targetNote}>
            The nutrition screen splits this target 30% protein / 45% carbs / 25% fat. Adjust it with
            a professional if you have specific needs.
          </AppText>
        </Card>

        <Card style={styles.card}>
          <AppText variant="label" tone="secondary" style={styles.cardLabel}>
            Preferred session length
          </AppText>
          <View style={styles.chipRow}>
            {DURATION_CHOICES.map((duration) => (
              <Chip
                key={duration}
                label={`${duration} min`}
                size="sm"
                active={profile.preferredDurationMin === duration}
                onPress={() => updateProfile({ preferredDurationMin: duration })}
              />
            ))}
          </View>
          <Divider />
          <AppText variant="label" tone="secondary" style={styles.cardLabel}>
            Available equipment
          </AppText>
          <View style={styles.chipRow}>
            {EQUIPMENT.map((equipment) => (
              <Chip
                key={equipment}
                label={equipment}
                size="sm"
                active={profile.equipment.includes(equipment)}
                onPress={() => toggleEquipment(equipment)}
              />
            ))}
          </View>
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Units" subtitle="Used across progress and nutrition" />
        <Card style={styles.card}>
          <SettingRow icon={Ruler} title="Body weight" subtitle="Display unit for weigh-ins" />
          <SegmentedControl
            options={[
              { label: 'Kilograms', value: 'kg' },
              { label: 'Pounds', value: 'lb' },
            ]}
            value={profile.units.weight}
            onChange={(weight) =>
              updateProfile({ units: { ...profile.units, weight: weight as 'kg' | 'lb' } })
            }
          />
          <AppText variant="label" tone="secondary" style={styles.cardLabel}>
            Height
          </AppText>
          <SegmentedControl
            options={[
              { label: 'Centimeters', value: 'cm' },
              { label: 'Feet / inches', value: 'ft' },
            ]}
            value={profile.units.height}
            onChange={(height) =>
              updateProfile({ units: { ...profile.units, height: height as 'cm' | 'ft' } })
            }
          />
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Notifications" subtitle="Stored as preferences on this device" />
        <Card padded={false} style={styles.listCard}>
          <View style={styles.listPadding}>
            <SettingRow
              icon={Bell}
              title="Workout reminders"
              subtitle="Session prompts based on your plan"
              switchValue={profile.notifications.workouts}
              onSwitchChange={(workouts) =>
                updateProfile({ notifications: { ...profile.notifications, workouts } })
              }
            />
            <Divider />
            <SettingRow
              icon={Flame}
              title="Meal logging nudges"
              subtitle="Gentle reminders to log meals"
              switchValue={profile.notifications.meals}
              onSwitchChange={(meals) =>
                updateProfile({ notifications: { ...profile.notifications, meals } })
              }
            />
            <Divider />
            <SettingRow
              icon={Dumbbell}
              title="Weekly summary"
              subtitle="A recap of your training week"
              switchValue={profile.notifications.weeklySummary}
              onSwitchChange={(weeklySummary) =>
                updateProfile({ notifications: { ...profile.notifications, weeklySummary } })
              }
            />
          </View>
        </Card>
        <AppText variant="small" tone="muted" style={styles.noticeNote}>
          This build does not send push notifications. These switches are saved preferences for a
          future notification service.
        </AppText>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Appearance" />
        <Card style={styles.card}>
          <SettingRow
            icon={Sparkles}
            title="Theme"
            subtitle="Both options keep the lime accent and dark surfaces"
          />
          <SegmentedControl
            options={[
              { label: 'Dark', value: 'dark' },
              { label: 'OLED black', value: 'oled' },
            ]}
            value={profile.appearance}
            onChange={(appearance) =>
              updateProfile({ appearance: appearance as 'dark' | 'oled' })
            }
          />
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="Privacy" subtitle="Local-first by design" />
        <Card style={styles.card}>
          <View style={styles.row}>
            <Shield color={colors.accent} size={18} strokeWidth={2.2} />
            <AppText variant="bodyStrong" style={styles.flex}>
              Your data never leaves this device
            </AppText>
          </View>
          <AppText variant="small" tone="secondary" style={styles.privacyText}>
            There is no account, no cloud sync and no analytics. Workouts, nutrition entries and
            settings are stored with AsyncStorage and can be deleted at any time.
          </AppText>
          <Button
            label="Delete all local data"
            icon={Trash2}
            variant="danger"
            onPress={confirmReset}
          />
        </Card>
      </View>

      <View style={styles.section}>
        <SectionHeader title="About" />
        <Card padded={false} style={styles.listCard}>
          <View style={styles.listPadding}>
            <SettingRow icon={Info} title="PULSE FITNESS" value={`v${APP_VERSION}`} />
            <Divider />
            <SettingRow
              icon={Target}
              title="Training disclaimer"
              subtitle="Work within your limits and consult a professional for medical advice."
            />
            <Divider />
            <SettingRow
              icon={Flame}
              title="Nutrition data"
              subtitle="Food and calorie values are rough sample estimates, not verified facts."
            />
          </View>
        </Card>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.footer}>
        <AppText variant="small" tone="muted">
          Made for focused training · No paid APIs, no backend
        </AppText>
      </ScrollView>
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
  saveNote: {
    marginTop: spacing.sm,
    fontSize: 11,
  },
  section: {
    marginTop: spacing.xl,
  },
  card: {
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
  targetNote: {
    fontSize: 11,
    lineHeight: 16,
  },
  listCard: {
    borderRadius: 20,
  },
  listPadding: {
    paddingHorizontal: spacing.lg,
    paddingVertical: 2,
  },
  noticeNote: {
    marginTop: spacing.sm,
    fontSize: 11,
    lineHeight: 16,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  privacyText: {
    lineHeight: 19,
  },
  footer: {
    marginTop: spacing.xl,
    paddingBottom: spacing.md,
    flexGrow: 1,
    justifyContent: 'center',
  },
});
