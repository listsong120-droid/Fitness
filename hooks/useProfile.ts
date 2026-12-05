import { useCallback } from 'react';
import { useApp } from '@/providers/AppProvider';
import { kgToLb, lbToKg } from '@/utils/metrics';

/** Profile helpers with weight/height display conversion. */
export function useProfile() {
  const { profile, updateProfile, sessions, favorites } = useApp();
  const usePounds = profile.units.weight === 'lb';

  const formatWeight = useCallback(
    (kg: number) => {
      const value = usePounds ? kgToLb(kg) : kg;
      return `${value.toFixed(1)} ${profile.units.weight}`;
    },
    [profile.units.weight, usePounds],
  );

  const parseWeightToKg = useCallback(
    (value: number) => (usePounds ? lbToKg(value) : value),
    [usePounds],
  );

  const heightLabel = useCallback(
    (cm: number) => {
      if (profile.units.height === 'cm') return `${Math.round(cm)} cm`;
      const totalInches = cm / 2.54;
      const feet = Math.floor(totalInches / 12);
      const inches = Math.round(totalInches % 12);
      return `${feet}' ${inches}"`;
    },
    [profile.units.height],
  );

  const setWeightUnit = useCallback(
    (weight: 'kg' | 'lb') => {
      updateProfile({ units: { ...profile.units, weight } });
    },
    [profile.units, updateProfile],
  );

  const setHeightUnit = useCallback(
    (height: 'cm' | 'ft') => {
      updateProfile({ units: { ...profile.units, height } });
    },
    [profile.units, updateProfile],
  );

  return {
    profile,
    updateProfile,
    sessions,
    favorites,
    formatWeight,
    parseWeightToKg,
    heightLabel,
    setWeightUnit,
    setHeightUnit,
  };
}
