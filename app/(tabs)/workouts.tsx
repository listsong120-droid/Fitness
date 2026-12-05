import React, { useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Heart, ListFilter, SearchX } from 'lucide-react-native';
import { useApp } from '@/providers/AppProvider';
import { spacing } from '@/constants/spacing';
import { countActiveFilters, searchWorkouts } from '@/services/workoutService';
import { emptyFilters, WORKOUT_CATEGORIES, type WorkoutFilters } from '@/types/workout';
import { ScrollScreen } from '@/components/ui/Screen';
import { AppText } from '@/components/ui/AppText';
import { Card } from '@/components/ui/Card';
import { Chip } from '@/components/ui/Chip';
import { EmptyState } from '@/components/ui/EmptyState';
import { IconButton } from '@/components/ui/IconButton';
import { Skeleton } from '@/components/ui/Skeleton';
import { SearchBar } from '@/components/workouts/SearchBar';
import { WorkoutCard } from '@/components/workouts/WorkoutCard';
import { FilterSheet } from '@/components/workouts/FilterSheet';

export default function WorkoutsScreen() {
  const router = useRouter();
  const { favorites, colors } = useApp();
  const params = useLocalSearchParams<{ favorites?: string }>();
  const [filters, setFilters] = useState<WorkoutFilters>(() =>
    params.favorites === '1' ? { ...emptyFilters, favoritesOnly: true } : emptyFilters,
  );
  const [filterOpen, setFilterOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setLoading(false), 320);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    if (params.favorites === '1') {
      setFilters((current) => ({ ...current, favoritesOnly: true }));
    }
  }, [params.favorites]);

  const results = useMemo(() => searchWorkouts(filters, favorites), [favorites, filters]);
  const activeFilters = countActiveFilters(filters);
  const hasFilters = activeFilters > 0 || filters.query.length > 0;

  const clearAll = () => setFilters(emptyFilters);

  return (
    <ScrollScreen contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <AppText variant="label" tone="accent">
          Library
        </AppText>
        <AppText variant="display" style={styles.title}>
          Find Your Workout
        </AppText>
        <AppText variant="small" tone="secondary">
          {results.length} {results.length === 1 ? 'session' : 'sessions'} · {favorites.length} saved
        </AppText>
      </View>

      <View style={styles.searchRow}>
        <SearchBar
          value={filters.query}
          onChangeText={(query) => setFilters((current) => ({ ...current, query }))}
        />
        <IconButton
          icon={ListFilter}
          onPress={() => setFilterOpen(true)}
          accessibilityLabel="Open filters"
          variant={activeFilters > 0 ? 'accent' : 'surface'}
          iconColor={activeFilters > 0 ? colors.accentInk : colors.textPrimary}
          badge={activeFilters > 0}
        />
        <IconButton
          icon={Heart}
          onPress={() =>
            setFilters((current) => ({ ...current, favoritesOnly: !current.favoritesOnly }))
          }
          accessibilityLabel="Show favorites only"
          variant={filters.favoritesOnly ? 'accent' : 'surface'}
          iconColor={filters.favoritesOnly ? colors.accentInk : colors.textPrimary}
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryRow}
        style={styles.categoryScroll}
      >
        {(['All', ...WORKOUT_CATEGORIES] as const).map((category) => (
          <Chip
            key={category}
            label={category}
            active={filters.category === category}
            onPress={() => setFilters((current) => ({ ...current, category }))}
          />
        ))}
      </ScrollView>

      {hasFilters ? (
        <View style={styles.activeFilterRow}>
          <AppText variant="small" tone="secondary">
            {activeFilters > 0
              ? `${activeFilters} filter${activeFilters === 1 ? '' : 's'} applied`
              : 'Search results'}
          </AppText>
          <AppText
            variant="small"
            tone="accent"
            onPress={clearAll}
            accessibilityRole="button"
          >
            Reset
          </AppText>
        </View>
      ) : null}

      <View style={styles.list}>
        {loading ? (
          <>
            {[0, 1, 2, 3].map((key) => (
              <Card key={key} style={styles.skeletonCard}>
                <View style={styles.skeletonRow}>
                  <Skeleton width={88} height={88} borderRadius={12} />
                  <View style={styles.skeletonText}>
                    <Skeleton width="70%" height={16} />
                    <Skeleton width="50%" height={12} />
                    <Skeleton width="40%" height={12} />
                  </View>
                </View>
              </Card>
            ))}
          </>
        ) : results.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No workouts match"
            description="Try a different muscle group, widen the duration, or clear your filters to see the full library."
            actionLabel="Clear filters"
            onAction={clearAll}
          />
        ) : (
          results.map((workout) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onPress={() => router.push(`/workout/${workout.id}`)}
            />
          ))
        )}
      </View>

      <FilterSheet
        visible={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        onApply={setFilters}
      />
    </ScrollScreen>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xxxl,
  },
  header: {
    paddingTop: spacing.sm,
    gap: 2,
  },
  title: {
    fontSize: 30,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  categoryScroll: {
    marginHorizontal: -spacing.lg,
    marginTop: spacing.md,
  },
  categoryRow: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  activeFilterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  list: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  skeletonCard: {
    padding: spacing.sm,
  },
  skeletonRow: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  skeletonText: {
    flex: 1,
    gap: spacing.sm,
  },
});
