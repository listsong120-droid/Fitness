import type { Exercise, Workout } from '@/types/workout';
import { EXERCISES, type ExerciseId } from './exercises';

type Prescription = Partial<Omit<Exercise, 'id'>>;

function prescribe(baseId: ExerciseId, overrides: Prescription = {}): Exercise {
  return { ...EXERCISES[baseId], ...overrides, id: baseId };
}

/** Gives each instance a unique id for list keys and session tracking. */
function sequence(exercises: Exercise[]): Exercise[] {
  return exercises.map((exercise, index) => ({ ...exercise, id: `${exercise.id}-${index + 1}` }));
}

export const workouts: Workout[] = [
  {
    id: 'upper-body-strength',
    title: 'Upper Body Strength',
    category: 'Strength',
    difficulty: 'Intermediate',
    durationMin: 45,
    calories: 420,
    description:
      'A balanced push-and-pull session that builds dense upper-body strength. Dumbbells keep the joints honest while the rep ranges leave room for progressive overload.',
    image: 'heroUpper',
    muscles: ['Chest', 'Back', 'Shoulders', 'Arms'],
    equipment: ['Dumbbells', 'Bench'],
    exercises: sequence([
      prescribe('benchPress', { sets: 4, reps: 10 }),
      prescribe('dumbbellRow', { sets: 4, reps: 12 }),
      prescribe('shoulderPress', { sets: 3, reps: 10 }),
      prescribe('lateralRaise', { sets: 3, reps: 15 }),
      prescribe('bicepCurl', { sets: 3, reps: 12 }),
      prescribe('tricepDip', { sets: 3, reps: 12 }),
      prescribe('pushup', { sets: 3, reps: 15, restSec: 45 }),
      prescribe('plank', { sets: 2, durationSec: 45 }),
    ]),
  },
  {
    id: 'lower-body-power',
    title: 'Lower Body Power',
    category: 'Strength',
    difficulty: 'Advanced',
    durationMin: 40,
    calories: 460,
    description:
      'Heavy compound patterns with explosive finishes. Long rests are intentional — this session is about quality reps, not speed.',
    image: 'lowerPower',
    muscles: ['Quads', 'Glutes', 'Hamstrings', 'Calves'],
    equipment: ['Barbell', 'Bench'],
    exercises: sequence([
      prescribe('barbellSquat'),
      prescribe('romanianDeadlift'),
      prescribe('lunge', { sets: 3, reps: 12 }),
      prescribe('gobletSquat', { sets: 3, reps: 12 }),
      prescribe('boxJump'),
      prescribe('calfRaise'),
      prescribe('wallSit'),
    ]),
  },
  {
    id: 'full-body-flow',
    title: 'Full Body Flow',
    category: 'Mobility',
    difficulty: 'Beginner',
    durationMin: 30,
    calories: 210,
    description:
      'A low-impact flow that opens the hips, frees the spine and reinforces core control. Perfect as an active recovery day.',
    image: 'fullBodyFlow',
    muscles: ['Spine', 'Hips', 'Core'],
    equipment: ['Mat'],
    exercises: sequence([
      prescribe('catCow'),
      prescribe('downwardDog'),
      prescribe('hipOpener'),
      prescribe('birdDog', { sets: 2, reps: 10 }),
      prescribe('bearCrawl', { sets: 2 }),
      prescribe('childsPose', { durationSec: 60 }),
    ]),
  },
  {
    id: 'hiit-ignite',
    title: 'HIIT Ignite',
    category: 'HIIT',
    difficulty: 'Advanced',
    durationMin: 20,
    calories: 300,
    description:
      'Short, brutal intervals that spike your heart rate and torch calories. Move fast, rest hard, and stop if your form breaks.',
    image: 'hiitBurn',
    muscles: ['Full body', 'Core', 'Legs'],
    equipment: ['Bodyweight'],
    exercises: sequence([
      prescribe('burpee'),
      prescribe('mountainClimber'),
      prescribe('jumpingJack'),
      prescribe('highKnees'),
      prescribe('squat', { reps: 20, restSec: 30 }),
      prescribe('boxJump', { sets: 2 }),
    ]),
  },
  {
    id: 'core-mobility-reset',
    title: 'Core & Mobility Reset',
    category: 'Mobility',
    difficulty: 'Beginner',
    durationMin: 25,
    calories: 150,
    description:
      'Slow core work paired with rotational mobility. Great between heavy training days to keep your trunk strong and your spine moving.',
    image: 'coreMobility',
    muscles: ['Core', 'Obliques', 'Spine'],
    equipment: ['Mat'],
    exercises: sequence([
      prescribe('deadBug'),
      prescribe('birdDog'),
      prescribe('sidePlank', { sets: 2, durationSec: 30 }),
      prescribe('gluteBridge'),
      prescribe('thoracicRotation'),
      prescribe('childsPose', { durationSec: 60 }),
    ]),
  },
  {
    id: 'sprint-intervals',
    title: 'Sprint Intervals',
    category: 'Cardio',
    difficulty: 'Intermediate',
    durationMin: 30,
    calories: 380,
    description:
      'A progressive sprint ladder built to raise your ceiling. Warm up first, then alternate hard efforts with full recovery.',
    image: 'cardioSprint',
    muscles: ['Legs', 'Cardio', 'Core'],
    equipment: ['Cardio Machine'],
    exercises: sequence([
      prescribe('inclineWalk', { durationSec: 300 }),
      prescribe('sprint', { sets: 6, durationSec: 30, restSec: 60 }),
      prescribe('highKnees', { sets: 2, durationSec: 30 }),
      prescribe('inclineWalk', { durationSec: 180, restSec: 0 }),
    ]),
  },
  {
    id: 'kettlebell-power',
    title: 'Kettlebell Power',
    category: 'Strength',
    difficulty: 'Intermediate',
    durationMin: 35,
    calories: 400,
    description:
      'Hip-driven power and grip endurance. Every swing is a hinge, not a squat — snap the hips and let the bell float.',
    image: 'kettlebellPower',
    muscles: ['Glutes', 'Hamstrings', 'Core', 'Shoulders'],
    equipment: ['Kettlebell', 'Mat'],
    exercises: sequence([
      prescribe('kettlebellSwing'),
      prescribe('gobletSquat'),
      prescribe('lunge'),
      prescribe('russianTwist'),
      prescribe('gluteBridge'),
      prescribe('plank', { sets: 2, durationSec: 45 }),
    ]),
  },
  {
    id: 'yoga-flow-reset',
    title: 'Yoga Flow Reset',
    category: 'Recovery',
    difficulty: 'Beginner',
    durationMin: 20,
    calories: 120,
    description:
      'A gentle floor-based flow to decompress after a long day. Breathe slowly, move with intention and stop before anything pinches.',
    image: 'yogaFlow',
    muscles: ['Spine', 'Hips', 'Shoulders'],
    equipment: ['Mat'],
    exercises: sequence([
      prescribe('catCow'),
      prescribe('downwardDog'),
      prescribe('hipOpener'),
      prescribe('hamstringStretch'),
      prescribe('thoracicRotation'),
      prescribe('childsPose', { durationSec: 90 }),
    ]),
  },
  {
    id: 'recovery-stretch',
    title: 'Deep Recovery Stretch',
    category: 'Recovery',
    difficulty: 'Beginner',
    durationMin: 15,
    calories: 80,
    description:
      'Fifteen minutes of long-hold stretching for tight hamstrings, hips and spine. Ideal on rest days or after lower-body work.',
    image: 'recoveryStretch',
    muscles: ['Hamstrings', 'Hips', 'Spine'],
    equipment: ['Mat'],
    exercises: sequence([
      prescribe('hamstringStretch'),
      prescribe('hipOpener'),
      prescribe('thoracicRotation'),
      prescribe('catCow'),
      prescribe('childsPose', { durationSec: 90 }),
    ]),
  },
  {
    id: 'body-sculpt-circuit',
    title: 'Body Sculpt Circuit',
    category: 'Strength',
    difficulty: 'Intermediate',
    durationMin: 30,
    calories: 320,
    description:
      'A dumbbell circuit that keeps you moving from head to toe. Minimal rest, higher reps, and a serious pump at the finish.',
    image: 'bodySculpt',
    muscles: ['Full body', 'Core', 'Arms'],
    equipment: ['Dumbbells'],
    exercises: sequence([
      prescribe('gobletSquat', { sets: 3, restSec: 40 }),
      prescribe('shoulderPress', { sets: 3, restSec: 40 }),
      prescribe('dumbbellRow', { sets: 3, reps: 14, restSec: 40 }),
      prescribe('lateralRaise', { sets: 3, reps: 15, restSec: 30 }),
      prescribe('bicepCurl', { sets: 3, reps: 14, restSec: 30 }),
      prescribe('russianTwist'),
      prescribe('plank', { sets: 2, durationSec: 40 }),
    ]),
  },
  {
    id: 'dumbbell-base',
    title: 'Dumbbell Strength Base',
    category: 'Strength',
    difficulty: 'Beginner',
    durationMin: 25,
    calories: 240,
    description:
      'Your first dumbbell session. Learn the six foundational patterns with conservative volume and generous rest.',
    image: 'bodyStrength',
    muscles: ['Chest', 'Back', 'Legs', 'Core'],
    equipment: ['Dumbbells', 'Bench'],
    exercises: sequence([
      prescribe('benchPress', { sets: 3, reps: 10, restSec: 60 }),
      prescribe('dumbbellRow', { sets: 3, reps: 12, restSec: 60 }),
      prescribe('shoulderPress', { sets: 3, reps: 10, restSec: 60 }),
      prescribe('squat', { sets: 2, reps: 15 }),
      prescribe('bicepCurl', { sets: 2, reps: 12 }),
      prescribe('plank', { sets: 2, durationSec: 30 }),
    ]),
  },
  {
    id: 'endurance-builder',
    title: 'Endurance Builder',
    category: 'Cardio',
    difficulty: 'Advanced',
    durationMin: 40,
    calories: 480,
    description:
      'Sustained conditioning with minimal equipment. Pace yourself early — the last ten minutes are the workout.',
    image: 'cardioSprint',
    muscles: ['Cardio', 'Full body', 'Legs'],
    equipment: ['Bodyweight', 'Jump Rope'],
    exercises: sequence([
      prescribe('jumpingJack', { durationSec: 60, restSec: 20 }),
      prescribe('highKnees', { durationSec: 45, restSec: 20 }),
      prescribe('mountainClimber', { durationSec: 45, restSec: 20 }),
      prescribe('burpee', { sets: 2, durationSec: 40 }),
      prescribe('jumpRope', { sets: 2, durationSec: 120, restSec: 40 }),
      prescribe('inclineWalk', { durationSec: 300, restSec: 0 }),
    ]),
  },
];

export const featuredWorkoutId = 'upper-body-strength';

const byId = new Map(workouts.map((workout) => [workout.id, workout]));

export function getWorkout(id: string | undefined): Workout | undefined {
  if (!id) return undefined;
  return byId.get(id);
}

export const recommendedWorkoutIds = [
  'body-sculpt-circuit',
  'hiit-ignite',
  'kettlebell-power',
  'core-mobility-reset',
  'sprint-intervals',
];
