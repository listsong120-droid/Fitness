import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, ChevronRight, Flame, Plus, RefreshCw } from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { useNutrition } from '@/hooks/useNutrition';
import { formatDateKeyLong } from '@/utils/date';
import { progressValue } from '@/utils/metrics';
import { spacing } from '@/constants/spacing';
import { MEAL_TYPES, type FoodEntry, type MealType } from '@/types/nutrition';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { IconButton } from '@/components/ui/IconButton';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { ProgressRing } from '@/components/ui/ProgressRing';
import { MealSection } from '@/components/nutrition/MealSection';
import { EntrySheet } from '@/components/nutrition/EntrySheet';

export default function NutritionScreen() {
  const router = useRouter();
  const { profile } = useApp();
  const {
    date,
    isToday,
    byMeal,
    loggedByMeal,
    totals,
    targets,
    remaining,
    overBy,
    calorieProgress,
    setServings,
    changeMeal,
    removeEntry,
    shiftDay,
    goToToday,
  } = useNutrition();
  const [activeEntry, setActiveEntry] = useState<FoodEntry | null>(null);

  const macroRows = [
    { label: 'Protein', value: totals.protein, target: targets.protein, color: '#C6FF4D' },
    { label: 'Carbs', value: totals.carbs, target: targets.carbs, color: '#7CC8FF' },
    { label: 'Fat', value: totals.fat, target: targets.fat, color: '#FFB35C' },
  ];

  const openAdd = (meal?: MealType) => {
    router.push({
      pathname: '/nutrition/add-food',
      params: meal ? { meal, date } : { date },
    });
  };

  return (
    <ScrollScreen
      footer={
        <Button
          label="Log Food"
          icon={Plus}
          size="lg"
          fullWidth
          onPress={() => openAdd()}
          accessibilityLabel="Log food"
        />
      }
    >
      <View style={styles.header}>
        <View style={styles.flex}>
          <AppText variant="label" tone="accent">
            Daily fuel
          </AppText>
          <AppText variant="display" style={styles.title}>
            Nutrition
          </AppText>
        </View>
        <Badge label={`${profile.dailyCalorieTarget} kcal goal`} tone="neutral" icon={Flame} />
      </View>

      <View style={styles.dateBar}>
        <IconButton
          icon={ChevronLeft}
          onPress={() => shiftDay(-1)}
          accessibilityLabel="Previous day"
          size={34}
          variant="ghost"
        />
        <AppText variant="bodyStrong">{isToday ? 'Today' : formatDateKeyLong(date)}</AppText>
        <IconButton
          icon={ChevronRight}
          onPress={() => shiftDay(1)}
          accessibilityLabel="Next day"
          size={34}
          variant="ghost"
          disabled={isToday}
        />
        {!isToday ? (
          <IconButton
            icon={RefreshCw}
            onPress={goToToday}
            accessibilityLabel="Back to today"
            size={34}
            variant="surface"
          />
        ) : null}
      </View>

      <Card>
        <View style={styles.summaryRow}>
          <ProgressRing progress={calorieProgress} size={144} strokeWidth={12}>
            <View style={styles.ringCenter}>
              <AppText variant="display" style={styles.consumed}>
                {Math.round(totals.calories)}
              </AppText>
              <AppText variant="small" tone="muted">
                of {targets.calories} kcal
              </AppText>
            </View>
          </ProgressRing>
          <View style={styles.summaryRight}>
            <AppText variant="label" tone="secondary">
              {overBy > 0 ? 'Over target' : 'Remaining'}
            </AppText>
            <AppText variant="display" color={overBy > 0 ? '#FF5C5C' : '#F5F7F3'} style={styles.remaining}>
              {overBy > 0 ? overBy : remaining}
            </AppText>
            <AppText variant="small" tone="secondary" style={styles.remainingUnit}>
              kcal
            </AppText>
            <View style={styles.macroList}>
              {macroRows.map((macro) => (
                <View key={macro.label} style={styles.macroRow}>
                  <View style={styles.macroHeader}>
                    <AppText variant="small" tone="secondary">
                      {macro.label}
                    </AppText>
                    <AppText variant="small" tone="secondary">
                      {Math.round(macro.value)} / {macro.target}g
                    </AppText>
                  </View>
                  <ProgressBar
                    progress={progressValue(macro.value, macro.target)}
                    height={5}
                    color={macro.color}
                  />
                </View>
              ))}
            </View>
          </View>
        </View>
      </Card>

      <AppText variant="small" tone="muted" style={styles.disclaimer}>
        Macro targets use a simple 30/45/25 split of your calorie goal. Sample food values are rough
        estimates for tracking — not medical or nutritional advice.
      </AppText>

      <View style={styles.meals}>
        {MEAL_TYPES.map((meal) => (
          <MealSection
            key={meal}
            meal={meal}
            entries={byMeal[meal]}
            totals={loggedByMeal[meal]}
            onAdd={() => openAdd(meal)}
            onEntryPress={setActiveEntry}
          />
        ))}
      </View>

      <EntrySheet
        entry={activeEntry}
        onClose={() => setActiveEntry(null)}
        onSave={(servings, meal) => {
          if (!activeEntry) return;
          setServings(activeEntry.id, servings);
          changeMeal(activeEntry.id, meal);
        }}
        onDelete={() => {
          if (activeEntry) removeEntry(activeEntry.id);
        }}
      />
    </ScrollScreen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingTop: spacing.sm,
  },
  title: {
    fontSize: 30,
  },
  dateBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  ringCenter: {
    alignItems: 'center',
  },
  consumed: {
    fontSize: 28,
  },
  summaryRight: {
    flex: 1,
  },
  remaining: {
    fontSize: 32,
    lineHeight: 36,
  },
  remainingUnit: {
    marginTop: -4,
  },
  macroList: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  macroRow: {
    gap: 4,
  },
  macroHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  disclaimer: {
    marginTop: spacing.md,
    fontSize: 11,
    lineHeight: 16,
  },
  meals: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
});
