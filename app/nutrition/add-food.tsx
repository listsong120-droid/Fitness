import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, Check, Plus, SearchX } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useApp } from '@/providers/AppProvider';
import { useNutrition } from '@/hooks/useNutrition';
import { searchFoods } from '@/services/nutritionService';
import { spacing, radius } from '@/constants/spacing';
import {
  FOOD_CATEGORIES,
  MEAL_TYPES,
  type Food,
  type FoodCategory,
  type MealType,
} from '@/types/nutrition';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Button } from '@/components/ui/Button';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { PressableScale } from '@/components/ui/PressableScale';
import { BottomSheet } from '@/components/ui/BottomSheet';
import { Stepper } from '@/components/ui/Stepper';
import { SearchBar } from '@/components/workouts/SearchBar';

function defaultMeal(): MealType {
  const hour = new Date().getHours();
  if (hour < 11) return 'Breakfast';
  if (hour < 16) return 'Lunch';
  if (hour < 21) return 'Dinner';
  return 'Snacks';
}

export default function AddFoodScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ meal?: string; date?: string }>();
  const { colors } = useApp();
  const { logFood } = useNutrition(params.date);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FoodCategory | 'All'>('All');
  const [selected, setSelected] = useState<Food | null>(null);
  const [servings, setServings] = useState(1);
  const [meal, setMeal] = useState<MealType>(
    (MEAL_TYPES as string[]).includes(params.meal ?? '') ? (params.meal as MealType) : defaultMeal(),
  );
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const results = useMemo(() => searchFoods(query, category), [query, category]);

  const openFood = (food: Food) => {
    setSelected(food);
    setServings(1);
  };

  const addSelected = () => {
    if (!selected) return;
    logFood(selected, servings, meal);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => undefined);
    setLastAdded(`${selected.name} · ${meal}`);
    setSelected(null);
  };

  return (
    <ScrollScreen
      footer={
        <Button label="Done" size="lg" fullWidth onPress={() => router.back()} />
      }
    >
      <View style={styles.header}>
        <IconButton
          icon={ArrowLeft}
          onPress={() => router.back()}
          accessibilityLabel="Go back"
          variant="surface"
        />
        <View style={styles.flex}>
          <AppText variant="label" tone="accent">
            Food database
          </AppText>
          <AppText variant="h1" style={styles.title}>
            Log Food
          </AppText>
        </View>
      </View>

      <View style={styles.searchRow}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
          placeholder="Search foods, e.g. chicken"
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categories}
        style={styles.categoryScroll}
      >
        {(['All', ...FOOD_CATEGORIES] as const).map((option) => (
          <Chip
            key={option}
            label={option}
            size="sm"
            active={category === option}
            onPress={() => setCategory(option)}
          />
        ))}
      </ScrollView>

      {lastAdded ? (
        <View style={[styles.addedBanner, { backgroundColor: colors.accentSoft, borderColor: colors.accentBorder }]}>
          <Check color={colors.accent} size={15} strokeWidth={2.6} />
          <AppText variant="small" tone="accent" style={styles.flex} numberOfLines={1}>
            Added {lastAdded}
          </AppText>
        </View>
      ) : null}

      <AppText variant="small" tone="secondary" style={styles.count}>
        {results.length} foods · values are estimates per serving
      </AppText>

      <View style={styles.list}>
        {results.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No foods found"
            description="Try a different word or pick another category to browse the sample database."
            actionLabel="Clear search"
            onAction={() => {
              setQuery('');
              setCategory('All');
            }}
          />
        ) : (
          results.map((food) => (
            <PressableScale
              key={food.id}
              onPress={() => openFood(food)}
              accessibilityLabel={`Add ${food.name}`}
              style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={styles.flex}>
                <AppText variant="bodyStrong" numberOfLines={1}>
                  {food.name}
                </AppText>
                <AppText variant="small" tone="secondary">
                  {food.servingLabel} · {food.protein}p / {food.carbs}c / {food.fat}f
                </AppText>
              </View>
              <View style={styles.rowRight}>
                <View style={styles.calories}>
                  <AppText variant="bodyStrong">{food.calories}</AppText>
                  <AppText variant="small" tone="muted" style={styles.kcal}>
                    kcal
                  </AppText>
                </View>
                <View style={[styles.addIcon, { backgroundColor: colors.accentSoft }]}>
                  <Plus color={colors.accent} size={16} strokeWidth={2.6} />
                </View>
              </View>
            </PressableScale>
          ))
        )}
      </View>

      <BottomSheet
        visible={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name ?? 'Food'}
        subtitle={selected ? `${selected.servingLabel} · ${selected.calories} kcal` : undefined}
      >
        {selected ? (
          <View>
            <Stepper
              label="Servings"
              value={servings}
              min={0.5}
              max={10}
              step={0.5}
              formatValue={(value) => `${value}×`}
              onChange={setServings}
            />
            <View style={[styles.preview, { backgroundColor: colors.surface }]}>
              <Preview label="Calories" value={`${Math.round(selected.calories * servings)}`} />
              <Preview label="Protein" value={`${Math.round(selected.protein * servings)}g`} />
              <Preview label="Carbs" value={`${Math.round(selected.carbs * servings)}g`} />
              <Preview label="Fat" value={`${Math.round(selected.fat * servings)}g`} />
            </View>

            <AppText variant="label" tone="secondary" style={styles.mealLabel}>
              Add to meal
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

            <Button
              label={`Add to ${meal}`}
              icon={Plus}
              size="lg"
              fullWidth
              onPress={addSelected}
              style={styles.addButton}
            />
            <AppText variant="small" tone="muted" center style={styles.sheetNote}>
              Estimates only. Adjust servings to match what you actually ate.
            </AppText>
          </View>
        ) : null}
      </BottomSheet>
    </ScrollScreen>
  );
}

function Preview({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.previewItem}>
      <AppText variant="bodyStrong">{value}</AppText>
      <AppText variant="label" tone="muted" style={styles.previewLabel}>
        {label}
      </AppText>
    </View>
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
  searchRow: {
    marginTop: spacing.lg,
  },
  categoryScroll: {
    marginHorizontal: -spacing.lg,
    marginTop: spacing.md,
  },
  categories: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  addedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginTop: spacing.md,
  },
  count: {
    marginTop: spacing.md,
  },
  list: {
    marginTop: spacing.sm,
    gap: spacing.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.md + 2,
    borderRadius: radius.lg,
    borderWidth: 1,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  calories: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 2,
  },
  kcal: {
    fontSize: 10,
    marginBottom: 2,
  },
  addIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  preview: {
    flexDirection: 'row',
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    marginTop: spacing.md,
  },
  previewItem: {
    flex: 1,
    alignItems: 'center',
    gap: 1,
  },
  previewLabel: {
    fontSize: 8,
  },
  mealLabel: {
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
    fontSize: 10,
  },
  mealRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  addButton: {
    marginTop: spacing.lg,
  },
  sheetNote: {
    marginTop: spacing.sm,
    fontSize: 11,
  },
});
