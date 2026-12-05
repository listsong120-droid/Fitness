import React, { useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ArrowLeft, Camera, Check } from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { avatarOptions, images } from '@/constants/images';
import { FITNESS_GOALS, FITNESS_LEVELS, type FitnessGoal, type FitnessLevel } from '@/types/user';
import { spacing, radius } from '@/constants/spacing';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { IconButton } from '@/components/ui/IconButton';
import { PressableScale } from '@/components/ui/PressableScale';

export default function EditProfileScreen() {
  const router = useRouter();
  const { profile, updateProfile, colors } = useApp();
  const [name, setName] = useState(profile.name);
  const [level, setLevel] = useState<FitnessLevel>(profile.level);
  const [goal, setGoal] = useState<FitnessGoal>(profile.goal);
  const [avatar, setAvatar] = useState(profile.avatar);
  const [touched, setTouched] = useState(false);

  const trimmed = name.trim();
  const nameError = trimmed.length < 2 || trimmed.length > 24;

  const save = () => {
    setTouched(true);
    if (nameError) return;
    updateProfile({ name: trimmed, level, goal, avatar });
    router.back();
  };

  return (
    <ScrollScreen
      footer={<Button label="Save profile" icon={Check} size="lg" fullWidth onPress={save} />}
    >
      <View style={styles.header}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          variant="surface"
        />
        <AppText variant="h1" style={styles.title}>
          Edit profile
        </AppText>
      </View>

      <Card style={styles.card}>
        <AppText variant="label" tone="secondary" style={styles.sectionLabel}>
          Avatar
        </AppText>
        <View style={styles.avatarRow}>
          {avatarOptions.map((option) => {
            const active = avatar === option;
            return (
              <PressableScale
                key={option}
                onPress={() => setAvatar(option)}
                accessibilityLabel={`Choose avatar ${option}`}
                style={styles.avatarOption}
              >
                <View
                  style={[
                    styles.avatarImageWrap,
                    {
                      borderColor: active ? colors.accent : colors.border,
                      borderWidth: active ? 2 : 1,
                    },
                  ]}
                >
                  <Image
                    source={images[option]}
                    style={[styles.avatarImage, { backgroundColor: colors.surface }]}
                    contentFit="cover"
                    transition={150}
                  />
                </View>
                {active ? (
                  <View style={[styles.avatarCheck, { backgroundColor: colors.accent }]}>
                    <Check color={colors.accentInk} size={11} strokeWidth={3} />
                  </View>
                ) : null}
              </PressableScale>
            );
          })}
          <View style={styles.avatarHint}>
            <Camera color={colors.textMuted} size={16} strokeWidth={2.2} />
            <AppText variant="small" tone="muted" style={styles.avatarHintText}>
              Profile photos are bundled with the app. Custom photo upload needs a device media
              picker and is not part of this build.
            </AppText>
          </View>
        </View>
      </Card>

      <Card style={styles.card}>
        <AppText variant="label" tone="secondary" style={styles.sectionLabel}>
          Display name
        </AppText>
        <TextInput
          value={name}
          onChangeText={(value) => {
            setName(value);
            setTouched(true);
          }}
          placeholder="Your name"
          placeholderTextColor={colors.textMuted}
          maxLength={24}
          style={[
            styles.input,
            {
              color: colors.textPrimary,
              backgroundColor: colors.surface,
              borderColor: touched && nameError ? colors.error : colors.border,
            },
          ]}
          accessibilityLabel="Display name"
          selectionColor={colors.accent}
        />
        <AppText
          variant="small"
          tone={touched && nameError ? 'error' : 'muted'}
          style={styles.helper}
        >
          {touched && nameError
            ? 'Enter a name between 2 and 24 characters.'
            : `${trimmed.length}/24 characters`}
        </AppText>
      </Card>

      <Card style={styles.card}>
        <AppText variant="label" tone="secondary" style={styles.sectionLabel}>
          Fitness level
        </AppText>
        <View style={styles.chipRow}>
          {FITNESS_LEVELS.map((option) => (
            <Chip
              key={option}
              label={option}
              active={level === option}
              onPress={() => setLevel(option)}
            />
          ))}
        </View>
      </Card>

      <Card style={styles.card}>
        <AppText variant="label" tone="secondary" style={styles.sectionLabel}>
          Primary goal
        </AppText>
        <View style={styles.chipRow}>
          {FITNESS_GOALS.map((option) => (
            <Chip
              key={option}
              label={option}
              active={goal === option}
              onPress={() => setGoal(option)}
            />
          ))}
        </View>
      </Card>

      <AppText variant="small" tone="muted" style={styles.note}>
        Your profile is stored only on this device. Nothing is uploaded.
      </AppText>
    </ScrollScreen>
  );
}

const styles = StyleSheet.create({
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
    gap: spacing.sm,
  },
  sectionLabel: {
    fontSize: 10,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  avatarOption: {
    position: 'relative',
  },
  avatarImageWrap: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'visible',
  },
  avatarImage: {
    width: 62,
    height: 62,
    borderRadius: 31,
  },
  avatarCheck: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarHint: {
    flex: 1,
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'flex-start',
  },
  avatarHintText: {
    flex: 1,
    fontSize: 11,
    lineHeight: 16,
  },
  input: {
    height: 50,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
  helper: {
    marginTop: 2,
    fontSize: 11,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  note: {
    marginTop: spacing.lg,
    fontSize: 11,
    lineHeight: 16,
  },
});
