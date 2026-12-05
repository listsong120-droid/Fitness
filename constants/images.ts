export const images = {
  heroUpper: require('../assets/images/hero-upper.jpg'),
  bodyStrength: require('../assets/images/body-strength.jpg'),
  bodySculpt: require('../assets/images/body-sculpt.jpg'),
  hiitBurn: require('../assets/images/hiit-burn.jpg'),
  coreMobility: require('../assets/images/core-mobility.jpg'),
  cardioSprint: require('../assets/images/cardio-sprint.jpg'),
  lowerPower: require('../assets/images/lower-power.jpg'),
  fullBodyFlow: require('../assets/images/full-body-flow.jpg'),
  kettlebellPower: require('../assets/images/kettlebell-power.jpg'),
  recoveryStretch: require('../assets/images/recovery-stretch.jpg'),
  yogaFlow: require('../assets/images/yoga-flow.jpg'),
  avatar: require('../assets/images/avatar.jpg'),
  avatarAthlete: require('../assets/images/avatar-athlete.jpg'),
} as const;

export type ImageKey = keyof typeof images;

export const avatarOptions: ImageKey[] = ['avatarAthlete', 'avatar'];

export const defaultImage: ImageKey = 'bodyStrength';
