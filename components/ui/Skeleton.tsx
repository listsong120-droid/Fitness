import React, { useEffect } from 'react';
import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';

interface SkeletonProps {
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
  style?: StyleProp<ViewStyle>;
}

export function Skeleton({ width = '100%', height = 16, borderRadius = radius.sm, style }: SkeletonProps) {
  const colors = useThemeColors();
  const opacity = useSharedValue(0.35);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.9, { duration: 900, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        { width, height, borderRadius, backgroundColor: colors.surface },
        animatedStyle,
        style,
      ]}
    />
  );
}

/** Card-shaped placeholder used while a screen hydrates. */
export function SkeletonCard({ height = 160 }: { height?: number }) {
  const colors = useThemeColors();
  return (
    <Animated.View
      style={[
        styles.card,
        { height, backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Skeleton width="55%" height={14} />
      <Skeleton width="80%" height={22} style={{ marginTop: spacing.md }} />
      <Skeleton width="40%" height={12} style={{ marginTop: spacing.md }} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
});
