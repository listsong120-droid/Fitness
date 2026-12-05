import { useCallback } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '@/providers/AppProvider';
import type { Workout } from '@/types/workout';

/**
 * Starts a session, guarding any workout already in progress so an unfinished
 * session is never silently wiped.
 */
export function useStartWorkout() {
  const router = useRouter();
  const { active, startWorkout, discardActive } = useApp();

  return useCallback(
    (workout: Workout) => {
      if (active) {
        if (active.workoutId === workout.id) {
          router.push('/workout/active');
          return;
        }
        Alert.alert(
          'Workout in progress',
          'You have an unfinished session. Resume it, or discard it and start this workout.',
          [
            { text: 'Resume', onPress: () => router.push('/workout/active') },
            {
              text: 'Start new',
              style: 'destructive',
              onPress: () => {
                discardActive();
                startWorkout(workout);
                router.push('/workout/active');
              },
            },
            { text: 'Cancel', style: 'cancel' },
          ],
        );
        return;
      }

      startWorkout(workout);
      router.push('/workout/active');
    },
    [active, discardActive, router, startWorkout],
  );
}
