import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Apple, BarChart3, Dumbbell, Home, User } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import type { IconComponent } from '@/components/ui/types';

/** Shape of the props Expo Router passes to a custom tab bar. */
interface TabBarProps {
  state: {
    index: number;
    routes: { key: string; name: string }[];
  };
  navigateToTab: (routeKey: string) => void;
}

const TAB_ICONS: Record<string, IconComponent> = {
  index: Home,
  workouts: Dumbbell,
  progress: BarChart3,
  nutrition: Apple,
  profile: User,
};

function TabItem({
  label,
  focused,
  onPress,
  icon: Icon,
}: {
  label: string;
  focused: boolean;
  onPress: () => void;
  icon: IconComponent;
}) {
  const colors = useThemeColors();
  const progress = useSharedValue(focused ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(focused ? 1 : 0, {
      duration: 220,
      easing: Easing.out(Easing.cubic),
    });
  }, [focused, progress]);

  const pillStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.85 + progress.value * 0.15 }],
  }));

  return (
    <PressableScale
      onPress={onPress}
      accessibilityLabel={label}
      accessibilityRole="tab"
      style={styles.tab}
      scaleTo={0.94}
    >
      <View style={styles.iconWrap}>
        <Animated.View style={[styles.pill, { backgroundColor: colors.accentSoft }, pillStyle]} />
        <Icon
          color={focused ? colors.accent : colors.textMuted}
          size={21}
          strokeWidth={focused ? 2.4 : 2}
        />
      </View>
      <AppText
        variant="small"
        color={focused ? colors.accent : colors.textMuted}
        style={styles.label}
        numberOfLines={1}
      >
        {label}
      </AppText>
    </PressableScale>
  );
}

export function TabBar({ state, navigateToTab }: TabBarProps) {
  const colors = useThemeColors();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.bar,
        {
          backgroundColor: colors.card,
          borderTopColor: colors.border,
          paddingBottom: Math.max(insets.bottom, 10),
        },
      ]}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const label = String(route.name === 'index' ? 'Home' : route.name);
        const displayLabel = label.charAt(0).toUpperCase() + label.slice(1);
        const Icon = TAB_ICONS[route.name] ?? Home;

        return (
          <TabItem
            key={route.key}
            label={displayLabel}
            focused={focused}
            icon={Icon}
            onPress={() => {
              if (!focused) {
                navigateToTab(route.key);
              }
            }}
          />
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.xs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 2,
    gap: 3,
  },
  iconWrap: {
    width: 44,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 4,
    right: 4,
    borderRadius: 14,
  },
  label: {
    fontSize: 10,
    letterSpacing: 0.1,
  },
});
