import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Heart } from 'lucide-react-native';
import { spacing } from '@/constants/spacing';
import { useThemeColors } from '@/providers/AppProvider';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { AppText } from '@/components/ui/AppText';
import {
  DIFFICULTIES,
  DURATION_OPTIONS,
  EQUIPMENT,
  WORKOUT_CATEGORIES,
  emptyFilters,
  type Difficulty,
  type Equipment,
  type WorkoutFilters,
} from '@/types/workout';

interface FilterSheetProps {
  visible: boolean;
  onClose: () => void;
  filters: WorkoutFilters;
  onApply: (filters: WorkoutFilters) => void;
}

export function FilterSheet({ visible, onClose, filters, onApply }: FilterSheetProps) {
  const colors = useThemeColors();
  const [draft, setDraft] = useState<WorkoutFilters>(filters);

  useEffect(() => {
    if (visible) {
      setDraft(filters);
    }
  }, [filters, visible]);

  const toggleDifficulty = (value: Difficulty) => {
    setDraft((current) => ({
      ...current,
      difficulties: current.difficulties.includes(value)
        ? current.difficulties.filter((item) => item !== value)
        : [...current.difficulties, value],
    }));
  };

  const toggleEquipment = (value: Equipment) => {
    setDraft((current) => ({
      ...current,
      equipment: current.equipment.includes(value)
        ? current.equipment.filter((item) => item !== value)
        : [...current.equipment, value],
    }));
  };

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title="Filter workouts"
      subtitle="Narrow the library to what fits today"
    >
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <AppText variant="label" tone="secondary" style={styles.label}>
          Category
        </AppText>
        <View style={styles.chipRow}>
          {(['All', ...WORKOUT_CATEGORIES] as const).map((category) => (
            <Chip
              key={category}
              label={category}
              size="sm"
              active={draft.category === category}
              onPress={() => setDraft((current) => ({ ...current, category }))}
            />
          ))}
        </View>

        <AppText variant="label" tone="secondary" style={styles.label}>
          Difficulty
        </AppText>
        <View style={styles.chipRow}>
          {DIFFICULTIES.map((difficulty) => (
            <Chip
              key={difficulty}
              label={difficulty}
              size="sm"
              active={draft.difficulties.includes(difficulty)}
              onPress={() => toggleDifficulty(difficulty)}
            />
          ))}
        </View>

        <AppText variant="label" tone="secondary" style={styles.label}>
          Duration
        </AppText>
        <View style={styles.chipRow}>
          {DURATION_OPTIONS.map((option) => (
            <Chip
              key={option.value}
              label={option.label}
              size="sm"
              active={draft.duration === option.value}
              onPress={() => setDraft((current) => ({ ...current, duration: option.value }))}
            />
          ))}
        </View>

        <AppText variant="label" tone="secondary" style={styles.label}>
          Equipment
        </AppText>
        <View style={styles.chipRow}>
          {EQUIPMENT.map((equipment) => (
            <Chip
              key={equipment}
              label={equipment}
              size="sm"
              active={draft.equipment.includes(equipment)}
              onPress={() => toggleEquipment(equipment)}
            />
          ))}
        </View>

        <AppText variant="label" tone="secondary" style={styles.label}>
          Saved
        </AppText>
        <Chip
          label="Favorites only"
          size="sm"
          icon={Heart}
          active={draft.favoritesOnly}
          onPress={() =>
            setDraft((current) => ({ ...current, favoritesOnly: !current.favoritesOnly }))
          }
        />
        <View style={[styles.note, { backgroundColor: colors.surface }]}>
          <AppText variant="small" tone="secondary">
            Filters combine: a workout must match every selected group. Multiple difficulty or
            equipment options match any of the selected values.
          </AppText>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="Clear"
          variant="secondary"
          onPress={() => setDraft({ ...emptyFilters, query: draft.query })}
          style={styles.clearButton}
        />
        <Button
          label="Apply filters"
          onPress={() => {
            onApply(draft);
            onClose();
          }}
          style={styles.applyButton}
        />
      </View>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  scroll: {
    maxHeight: 420,
  },
  content: {
    paddingBottom: spacing.lg,
  },
  label: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    fontSize: 10,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  note: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: 12,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.sm,
  },
  clearButton: {
    flex: 0.45,
  },
  applyButton: {
    flex: 1,
  },
});
