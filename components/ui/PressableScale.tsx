import React from 'react';
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

interface PressableScaleProps {
  onPress?: () => void;
  onLongPress?: () => void;
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: 'button' | 'link' | 'tab' | 'imagebutton';
  haptic?: boolean;
  scaleTo?: number;
  hitSlop?: number;
}

/**
 * A pressable surface with a springy scale response. The pressable itself is an
 * overlay so the animated view keeps the layout size.
 */
export function PressableScale({
  onPress,
  onLongPress,
  children,
  style,
  disabled = false,
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole = 'button',
  haptic = true,
  scaleTo = 0.97,
  hitSlop,
}: PressableScaleProps) {
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - pressed.value * (1 - scaleTo) }],
  }));

  return (
    <Animated.View style={[style, animatedStyle]}>
      <Pressable
        onPressIn={() => {
          if (disabled) return;
          pressed.value = withSpring(1, { damping: 16, stiffness: 320 });
        }}
        onPressOut={() => {
          pressed.value = withSpring(0, { damping: 16, stiffness: 320 });
        }}
        onPress={() => {
          if (disabled) return;
          if (haptic) {
            void Haptics.selectionAsync().catch(() => undefined);
          }
          onPress?.();
        }}
        onLongPress={onLongPress}
        disabled={disabled}
        hitSlop={hitSlop}
        accessibilityRole={accessibilityRole}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityState={{ disabled }}
        style={StyleSheet.absoluteFill}
      />
      {children}
    </Animated.View>
  );
}
