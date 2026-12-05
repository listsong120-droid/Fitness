import React from 'react';
import { Redirect } from 'expo-router';
import { useApp } from '@/providers/AppProvider';

/** Entry gate: onboarding for new athletes, dashboard afterwards. */
export default function IndexScreen() {
  const { profile, ready } = useApp();

  if (!ready) return null;

  return <Redirect href={profile.onboarded ? '/(tabs)' : '/onboarding'} />;
}
