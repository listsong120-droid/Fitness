import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Cookie, Moon, Plus, Sunrise, UtensilsCrossed } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { PressableScale } from '@/components/ui/PressableScale';
import type { IconComponent } from '@/components/ui/types';
import type { FoodEntry, MacroTotals, MealType } from '@/types/nutrition';

const MEAL_ICONS: Record<MealType, IconComponent> = {
  Breakfast: Sunrise,
  Lunch: UtensilsCrossed,
  Dinner: Moon,
  Snacks: Cookie,
};

interface MealSectionProps {
  meal: MealType;
  entries: FoodEntry[];
  totals: MacroTotals;
  onAdd: () => void;
  onEntryPress: (entry: FoodEntry) => void;
}

export function MealSection({ meal, entries, totals, onAdd, onEntryPress }: MealSectionProps) {
  const colors = useThemeColors();
  const Icon = MEAL_ICONS[meal];

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.iconWrap, { backgroundColor: colors.surface }]}>
          <Icon color={colors.accent} size={16} strokeWidth={2.2} />
        </View>
        <View style={styles.flex}>
          <AppText variant="h3">{meal}</AppText>
          <AppText variant="small" tone="secondary">
            {Math.round(totals.calories)} kcal · {Math.round(totals.protein)}g protein
          </AppText>
        </View>
        <IconButton
          icon={Plus}
          onPress={onAdd}
          accessibilityLabel={`Add food to ${meal}`}
          size={32}
          variant="accent"
        />
      </View>

      {entries.length === 0 ? (
        <PressableScale
          onPress={onAdd}
          accessibilityLabel={`Log ${meal}`}
          style={[styles.empty, { borderColor: colors.border }]}
        >
          <AppText variant="small" tone="muted">
            Nothing logged — tap to add {meal.toLowerCase()}
          </AppText>
        </PressableScale>
      ) : (
        <View style={styles.list}>
          {entries.map((entry, index) => (
            <PressableScale
              key={entry.id}
              onPress={() => onEntryPress(entry)}
              accessibilityLabel={`Edit ${entry.name}`}
              style={[
                styles.entry,
                index < entries.length - 1
                  ? { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }
                  : null,
              ]}
            >
              <View style={styles.flex}>
                <AppText variant="bodyStrong" numberOfLines={1}>
                  {entry.name}
                </AppText>
                <AppText variant="small" tone="secondary">
                  {entry.servings === 1 ? entry.servingLabel : `${entry.servings} × ${entry.servingLabel}`}
                  {' · '}
                  {Math.round(entry.protein)}p / {Math.round(entry.carbs)}c / {Math.round(entry.fat)}f
                </AppText>
              </View>
              <View style={styles.calories}>
                <AppText variant="bodyStrong">{Math.round(entry.calories)}</AppText>
                <AppText variant="small" tone="muted" style={styles.kcal}>
                  kcal
                </AppText>
              </View>
            </PressableScale>
          ))}
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: spacing.sm,
  },
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    borderWidth: 1,
    borderStyle: 'dashed',
    borderRadius: 12,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  list: {
    marginTop: spacing.xs,
  },
  entry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  calories: {
    alignItems: 'flex-end',
    flexDirection: 'row',
    gap: 2,
  },
  kcal: {
    fontSize: 10,
    marginBottom: 2,
  },
});
