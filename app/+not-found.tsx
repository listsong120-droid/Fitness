import React from 'react';
import { useRouter } from 'expo-router';
import { Compass } from 'lucide-react-native';
import { Screen } from '@/components/ui/Screen';
import { EmptyState } from '@/components/ui/EmptyState';

export default function NotFoundScreen() {
  const router = useRouter();
  return (
    <Screen>
      <EmptyState
        icon={Compass}
        title="Screen not found"
        description="This route does not exist. Head back to your dashboard to keep training."
        actionLabel="Back to home"
        onAction={() => router.replace('/(tabs)')}
      />
    </Screen>
  );
}
