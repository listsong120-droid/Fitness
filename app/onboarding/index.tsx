import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInRight, FadeOutLeft } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import {
  Activity,
  ArrowRight,
  Check,
  ChevronLeft,
  Dumbbell,
  Flame,
  Footprints,
  Heart,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { spacing, radius } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { PressableScale } from '@/components/ui/PressableScale';
import { SmartImage } from '@/components/ui/SmartImage';
import type { IconComponent } from '@/components/ui/types';
import type { FitnessGoal, FitnessLevel } from '@/types/user';
import { DURATION_CHOICES, FITNESS_LEVELS } from '@/types/user';

const GOALS: { value: FitnessGoal; description: string; icon: IconComponent }[] = [
  { value: 'Build muscle', description: 'Progressive strength and size', icon: Dumbbell },
  { value: 'Lose weight', description: 'Burn calories, keep muscle', icon: Flame },
  { value: 'Improve endurance', description: 'More engine, more stamina', icon: Activity },
  { value: 'Stay active', description: 'Move well, feel good daily', icon: Heart },
];

const LEVELS: { value: FitnessLevel; description: string; icon: IconComponent }[] = [
  { value: 'Beginner', description: 'New to training or returning after a break', icon: Footprints },
  { value: 'Intermediate', description: 'Train regularly and know the basics', icon: Zap },
  { value: 'Advanced', description: 'Chasing performance and personal bests', icon: Trophy },
];

const STEPS = 4;

export default function OnboardingScreen() {
  const router = useRouter();
  const { completeOnboarding, profile } = useApp();
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<FitnessGoal>(profile.goal);
  const [level, setLevel] = useState<FitnessLevel>(profile.level);
  const [days, setDays] = useState(profile.weeklyWorkoutGoal);
  const [duration, setDuration] = useState(profile.preferredDurationMin);

  const canContinue = useMemo(() => {
    if (step === 0) return true;
    if (step === 1) return Boolean(goal);
    if (step === 2) return Boolean(level);
    return days >= 1 && days <= 7;
  }, [days, goal, level, step]);

  const finish = () => {
    completeOnboarding({
      goal,
      level,
      weeklyWorkoutGoal: days,
      preferredDurationMin: duration,
    });
    router.replace('/(tabs)');
  };

  const next = () => {
    if (step === STEPS - 1) {
      finish();
      return;
    }
    setStep((current) => current + 1);
  };

  const skip = () => {
    if (step >= STEPS - 1) {
      finish();
      return;
    }
    setStep((current) => current + 1);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
      <View style={styles.header}>
        <View style={styles.headerSide}>
          {step > 0 ? (
            <PressableScale
              onPress={() => setStep((current) => Math.max(0, current - 1))}
              accessibilityLabel="Go back"
              style={styles.backButton}
            >
              <ChevronLeft color="#F5F7F3" size={20} strokeWidth={2.2} />
            </PressableScale>
          ) : (
            <View style={styles.brand}>
              <View style={styles.brandDot} />
              <AppText variant="label" tone="accent">
                Pulse
              </AppText>
            </View>
          )}
        </View>
        <View style={styles.progress}>
          {Array.from({ length: STEPS }).map((_, index) => (
            <View
              key={index}
              style={[
                styles.progressSegment,
                { backgroundColor: index <= step ? '#C6FF4D' : '#272D29' },
              ]}
            />
          ))}
        </View>
        <View style={[styles.headerSide, styles.headerRight]}>
          {step > 0 && step < STEPS - 1 ? (
            <Pressable onPress={skip} hitSlop={12} accessibilityRole="button">
              <AppText variant="small" tone="secondary">
                Skip
              </AppText>
            </Pressable>
          ) : null}
        </View>
      </View>

      <Animated.View
        key={step}
        entering={FadeInRight.duration(280)}
        exiting={FadeOutLeft.duration(160)}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {step === 0 ? (
            <View>
              <View style={styles.hero}>
                <SmartImage source="hiitBurn" style={styles.heroImage} />
                <LinearGradient
                  colors={['rgba(9,11,10,0.1)', 'rgba(9,11,10,0.55)', '#090B0A']}
                  locations={[0, 0.55, 1]}
                  style={styles.heroOverlay}
                />
                <View style={styles.heroContent}>
                  <View style={styles.heroBadge}>
                    <Zap color="#C6FF4D" size={12} strokeWidth={2.6} />
                    <AppText variant="label" tone="accent">
                      Train with intent
                    </AppText>
                  </View>
                  <AppText variant="display" style={styles.heroTitle}>
                    WELCOME TO{'\n'}PULSE FITNESS
                  </AppText>
                </View>
              </View>
              <AppText variant="body" tone="secondary" style={styles.welcomeCopy}>
                A focused training system built around your goals — structured workouts, honest
                progress tracking and nutrition that fits your day.
              </AppText>
              <View style={styles.featureList}>
                {[
                  { icon: Dumbbell, text: 'Coached strength and conditioning sessions' },
                  { icon: Timer, text: 'Guided workouts with rest timers and haptics' },
                  { icon: Activity, text: 'Progress, streaks and achievements on device' },
                ].map(({ icon: Icon, text }) => (
                  <View key={text} style={styles.featureRow}>
                    <View style={styles.featureIcon}>
                      <Icon color="#C6FF4D" size={16} strokeWidth={2.2} />
                    </View>
                    <AppText variant="small" tone="secondary" style={styles.flex}>
                      {text}
                    </AppText>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {step === 1 ? (
            <View>
              <AppText variant="label" tone="accent">
                Step 1 of 3
              </AppText>
              <AppText variant="display" style={styles.stepTitle}>
                What are you{'\n'}training for?
              </AppText>
              <AppText variant="body" tone="secondary" style={styles.stepCopy}>
                We use your goal to shape workout suggestions and weekly targets.
              </AppText>
              <View style={styles.optionList}>
                {GOALS.map((option) => (
                  <OptionCard
                    key={option.value}
                    title={option.value}
                    description={option.description}
                    icon={option.icon}
                    selected={goal === option.value}
                    onPress={() => setGoal(option.value)}
                  />
                ))}
              </View>
            </View>
          ) : null}

          {step === 2 ? (
            <View>
              <AppText variant="label" tone="accent">
                Step 2 of 3
              </AppText>
              <AppText variant="display" style={styles.stepTitle}>
                Where are you{'\n'}right now?
              </AppText>
              <AppText variant="body" tone="secondary" style={styles.stepCopy}>
                Be honest — you can change this later. Difficulty scales with you.
              </AppText>
              <View style={styles.optionList}>
                {LEVELS.map((option) => (
                  <OptionCard
                    key={option.value}
                    title={option.value}
                    description={option.description}
                    icon={option.icon}
                    selected={level === option.value}
                    onPress={() => setLevel(option.value)}
                  />
                ))}
              </View>
              <View style={styles.levelsHint}>
                {FITNESS_LEVELS.includes(level) ? (
                  <AppText variant="small" tone="muted">
                    Recommended starting point: 3 sessions per week.
                  </AppText>
                ) : null}
              </View>
            </View>
          ) : null}

          {step === 3 ? (
            <View>
              <AppText variant="label" tone="accent">
                Step 3 of 3
              </AppText>
              <AppText variant="display" style={styles.stepTitle}>
                Build your{'\n'}weekly rhythm
              </AppText>
              <AppText variant="body" tone="secondary" style={styles.stepCopy}>
                Pick a frequency you can actually keep. Consistency beats intensity.
              </AppText>

              <View style={styles.frequencyCard}>
                <View style={styles.frequencyHeader}>
                  <AppText variant="h3">Days per week</AppText>
                  <AppText variant="h1" tone="accent">
                    {days}
                  </AppText>
                </View>
                <View style={styles.dayRow}>
                  {[1, 2, 3, 4, 5, 6, 7].map((value) => {
                    const active = value <= days;
                    return (
                      <Pressable
                        key={value}
                        onPress={() => setDays(value)}
                        accessibilityRole="button"
                        accessibilityLabel={`${value} days per week`}
                        style={[
                          styles.dayChip,
                          {
                            backgroundColor: active ? '#C6FF4D' : '#1C211E',
                            borderColor: active ? '#C6FF4D' : '#272D29',
                          },
                        ]}
                      >
                        <AppText
                          variant="small"
                          color={active ? '#0A0F05' : '#939B93'}
                          style={styles.dayChipText}
                        >
                          {value}
                        </AppText>
                      </Pressable>
                    );
                  })}
                </View>
                <AppText variant="small" tone="muted" style={styles.dayHint}>
                  {days >= 5
                    ? 'Ambitious. Keep one day for recovery.'
                    : days <= 2
                      ? 'A great starting pace — build from here.'
                      : 'A sustainable weekly rhythm.'}
                </AppText>
              </View>

              <View style={styles.frequencyCard}>
                <AppText variant="h3" style={styles.durationTitle}>
                  Session length
                </AppText>
                <View style={styles.durationRow}>
                  {DURATION_CHOICES.map((value) => {
                    const active = duration === value;
                    return (
                      <PressableScale
                        key={value}
                        onPress={() => setDuration(value)}
                        accessibilityLabel={`${value} minute sessions`}
                        style={[
                          styles.durationChip,
                          {
                            backgroundColor: active ? '#C6FF4D' : '#1C212E',
                            borderColor: active ? '#C6FF4D' : '#272D29',
                          },
                        ]}
                      >
                        <AppText
                          variant="bodyStrong"
                          color={active ? '#0A0F05' : '#939B93'}
                          style={styles.durationText}
                        >
                          {value} min
                        </AppText>
                      </PressableScale>
                    );
                  })}
                </View>
              </View>

              <View style={styles.summaryCard}>
                <AppText variant="label" tone="secondary">
                  Your starting plan
                </AppText>
                <AppText variant="h2" style={styles.summaryTitle}>
                  {days} sessions · {duration} min each
                </AppText>
                <AppText variant="small" tone="secondary">
                  {goal} · {level}
                </AppText>
              </View>
            </View>
          ) : null}
        </ScrollView>
      </Animated.View>

      <View style={styles.footer}>
        <View style={styles.footerRow}>
          {step > 0 ? (
            <Button
              label="Back"
              variant="ghost"
              size="lg"
              onPress={() => setStep((current) => Math.max(0, current - 1))}
              style={styles.backCta}
            />
          ) : null}
          <Button
            label={step === 0 ? 'Get started' : step === STEPS - 1 ? 'Finish setup' : 'Continue'}
            onPress={next}
            disabled={!canContinue}
            size="lg"
            fullWidth
            iconRight={step === STEPS - 1 ? Check : ArrowRight}
            style={styles.nextButton}
          />
        </View>
        <AppText variant="small" tone="muted" center style={styles.disclaimer}>
          Everything stays on this device. No account required.
        </AppText>
      </View>
    </SafeAreaView>
  );
}

function OptionCard({
  title,
  description,
  icon: Icon,
  selected,
  onPress,
}: {
  title: string;
  description: string;
  icon: IconComponent;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={title}
      style={[
        styles.option,
        {
          borderColor: selected ? '#C6FF4D' : '#272D29',
          backgroundColor: selected ? 'rgba(198,255,77,0.08)' : '#141715',
        },
      ]}
    >
      <View
        style={[
          styles.optionIcon,
          { backgroundColor: selected ? '#C6FF4D' : '#1C211E' },
        ]}
      >
        <Icon color={selected ? '#0A0F05' : '#C6FF4D'} size={20} strokeWidth={2.2} />
      </View>
      <View style={styles.flex}>
        <AppText variant="h3">{title}</AppText>
        <AppText variant="small" tone="secondary" style={styles.optionDescription}>
          {description}
        </AppText>
      </View>
      <View
        style={[
          styles.radio,
          {
            borderColor: selected ? '#C6FF4D' : '#37403A',
            backgroundColor: selected ? '#C6FF4D' : 'transparent',
          },
        ]}
      >
        {selected ? <Check color="#0A0F05" size={12} strokeWidth={3} /> : null}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#090B0A',
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
    gap: spacing.md,
  },
  headerSide: {
    width: 64,
    justifyContent: 'center',
  },
  headerRight: {
    alignItems: 'flex-end',
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#141715',
    borderWidth: 1,
    borderColor: '#272D29',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  brandDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#C6FF4D',
  },
  progress: {
    flex: 1,
    flexDirection: 'row',
    gap: 5,
  },
  progressSegment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  hero: {
    height: 320,
    borderRadius: radius.xxl,
    overflow: 'hidden',
    marginTop: spacing.sm,
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  heroContent: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    bottom: spacing.lg,
  },
  heroBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(9,11,10,0.72)',
    borderWidth: 1,
    borderColor: 'rgba(198,255,77,0.32)',
    marginBottom: spacing.md,
  },
  heroTitle: {
    fontSize: 38,
    lineHeight: 40,
    letterSpacing: -1.4,
  },
  welcomeCopy: {
    marginTop: spacing.lg,
  },
  featureList: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: 'rgba(198,255,77,0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepTitle: {
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  stepCopy: {
    marginBottom: spacing.lg,
  },
  optionList: {
    gap: spacing.md,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.xl,
    borderWidth: 1.5,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionDescription: {
    marginTop: 1,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  levelsHint: {
    marginTop: spacing.lg,
    alignItems: 'center',
  },
  frequencyCard: {
    backgroundColor: '#141715',
    borderWidth: 1,
    borderColor: '#272D29',
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
  },
  frequencyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  dayRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  dayChip: {
    flex: 1,
    height: 40,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dayChipText: {
    fontSize: 14,
  },
  dayHint: {
    marginTop: spacing.md,
  },
  durationTitle: {
    marginBottom: spacing.md,
  },
  durationRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  durationChip: {
    paddingHorizontal: spacing.md,
    height: 38,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationText: {
    fontSize: 13,
  },
  summaryCard: {
    backgroundColor: 'rgba(198,255,77,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(198,255,77,0.32)',
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginTop: spacing.sm,
  },
  summaryTitle: {
    marginTop: 4,
    marginBottom: 2,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: '#272D29',
    backgroundColor: '#090B0A',
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  backCta: {
    minWidth: 96,
  },
  nextButton: {
    flex: 1,
  },
  disclaimer: {
    marginTop: spacing.sm,
    fontSize: 11,
  },
});
