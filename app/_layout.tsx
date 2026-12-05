import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SystemUI from 'expo-system-ui';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
  Inter_800ExtraBold,
  Inter_900Black,
  useFonts,
} from '@expo-google-fonts/inter';
import { AppProvider, useApp } from '@/providers/AppProvider';
import { AppText } from '@/components/ui/AppText';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';

void SplashScreen.preventAutoHideAsync().catch(() => undefined);

function FontFailure() {
  const { colors } = useApp();
  return (
    <View style={[styles.boot, { backgroundColor: colors.background }]}>
      <AppText variant="h2" center>
        PULSE FITNESS
      </AppText>
      <AppText variant="small" tone="secondary" center style={styles.bootText}>
        The app could not load its typeface. Close and reopen the app to try again.
      </AppText>
    </View>
  );
}

function RootNavigator() {
  const { ready, colors } = useApp();
  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
    Inter_900Black,
  });

  const bootstrap = fontsLoaded || Boolean(fontError);

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background).catch(() => undefined);
  }, [colors.background]);

  useEffect(() => {
    if (bootstrap && ready) {
      void SplashScreen.hideAsync().catch(() => undefined);
    }
  }, [bootstrap, ready]);

  if (fontError && !fontsLoaded) {
    return <FontFailure />;
  }

  if (!bootstrap || !ready) {
    return (
      <View style={[styles.boot, { backgroundColor: colors.background }]}>
        <View style={[styles.logo, { backgroundColor: colors.accent }]} />
        <ActivityIndicator color={colors.accent} style={styles.bootText} />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      <View style={styles.flex}>
        <ErrorBoundary colors={colors}>
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: colors.background },
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="onboarding/index" options={{ animation: 'fade' }} />
            <Stack.Screen name="(tabs)" options={{ animation: 'fade' }} />
            <Stack.Screen name="workout/[id]" />
            <Stack.Screen
              name="workout/active"
              options={{ animation: 'slide_from_bottom', gestureEnabled: false }}
            />
            <Stack.Screen
              name="workout/complete"
              options={{ animation: 'fade', gestureEnabled: false }}
            />
            <Stack.Screen name="nutrition/add-food" options={{ animation: 'slide_from_bottom' }} />
            <Stack.Screen name="profile/edit" />
            <Stack.Screen name="settings" />
            <Stack.Screen name="plan" />
            <Stack.Screen name="+not-found" options={{ animation: 'fade' }} />
          </Stack>
        </ErrorBoundary>
      </View>
    </>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={styles.flex}>
      <SafeAreaProvider>
        <AppProvider>
          <RootNavigator />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  boot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  bootText: {
    marginTop: 4,
  },
  logo: {
    width: 54,
    height: 54,
    borderRadius: 18,
    marginBottom: 8,
  },
});
