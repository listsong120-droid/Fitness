import React, { useEffect, useMemo, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Trash2 } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { spacing } from '@/constants/spacing';
import { MEAL_TYPES, type FoodEntry, type MealType } from '@/types/nutrition';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { Stepper } from '@/components/ui/Stepper';

interface EntrySheetProps {
  entry: FoodEntry | null;
  onClose: () => void;
  onSave: (servings: number, meal: MealType) => void;
  onDelete: () => void;
}

export function EntrySheet({ entry, onClose, onSave, onDelete }: EntrySheetProps) {
  const colors = useThemeColors();
  const [servings, setServings] = useState(1);
  const [meal, setMeal] = useState<MealType>('Breakfast');

  useEffect(() => {
    if (entry) {
      setServings(entry.servings);
      setMeal(entry.meal);
    }
  }, [entry]);

  const preview = useMemo(() => {
    if (!entry) return { calories: 0, protein: 0, carbs: 0, fat: 0 };
    const ratio = servings / Math.max(entry.servings, 0.01);
    return {
      calories: entry.calories * ratio,
      protein: entry.protein * ratio,
      carbs: entry.carbs * ratio,
      fat: entry.fat * ratio,
    };
  }, [entry, servings]);

  if (!entry) return null;

  return (
    <BottomSheet
      visible={Boolean(entry)}
      onClose={onClose}
      title={entry.name}
      subtitle={entry.servingLabel}
    >
      <View style={styles.servingsRow}>
        <Stepper
          label="Servings"
          value={servings}
          min={0.5}
          max={10}
          step={0.5}
          formatValue={(value) => `${value}×`}
          onChange={setServings}
        />
      </View>

      <View style={styles.macroRow}>
        <Macro label="Calories" value={`${Math.round(preview.calories)}`} />
        <Macro label="Protein" value={`${Math.round(preview.protein)}g`} />
        <Macro label="Carbs" value={`${Math.round(preview.carbs)}g`} />
        <Macro label="Fat" value={`${Math.round(preview.fat)}g`} />
      </View>

      <AppText variant="label" tone="secondary" style={styles.mealLabel}>
        Meal
      </AppText>
      <View style={styles.mealRow}>
        {MEAL_TYPES.map((option) => (
          <Chip
            key={option}
            label={option}
            size="sm"
            active={meal === option}
            onPress={() => setMeal(option)}
          />
        ))}
      </View>

      <View style={styles.actions}>
        <Button
          label="Delete entry"
          icon={Trash2}
          variant="danger"
          onPress={() => {
            Alert.alert('Delete entry?', `Remove ${entry.name} from this day?`, [
              { text: 'Cancel', style: 'cancel' },
              {
                text: 'Delete',
                style: 'destructive',
                onPress: () => {
                  onDelete();
                  onClose();
                },
              },
            ]);
          }}
          style={styles.flex}
        />
        <Button
          label="Save changes"
          onPress={() => {
            onSave(servings, meal);
            onClose();
          }}
          style={styles.flex}
        />
      </View>
      <AppText variant="small" tone="muted" style={styles.note}>
        Values are rough estimates from sample food data, not verified nutrition facts.
      </AppText>
      <View style={[styles.divider, { backgroundColor: colors.border }]} />
    </BottomSheet>
  );
}

function Macro({ label, value }: { label: string; value: string }) {
  const colors = useThemeColors();
  return (
    <View style={[styles.macro, { backgroundColor: colors.surface }]}>
      <AppText variant="bodyStrong">{value}</AppText>
      <AppText variant="label" tone="muted" style={styles.macroLabel}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  servingsRow: {
    marginVertical: spacing.sm,
  },
  macroRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginVertical: spacing.sm,
  },
  macro: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    gap: 1,
  },
  macroLabel: {
    fontSize: 8,
  },
  mealLabel: {
    marginTop: spacing.md,
    marginBottom: spacing.sm,
    fontSize: 10,
  },
  mealRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  note: {
    marginTop: spacing.md,
    fontSize: 11,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginTop: spacing.sm,
  },
});
