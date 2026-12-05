import React from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { layout, radius } from '@/constants/spacing';
import { PressableScale } from './PressableScale';

interface CardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  padded?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
  tone?: 'card' | 'surface' | 'accent';
  bordered?: boolean;
}

export function Card({
  children,
  style,
  padded = true,
  onPress,
  accessibilityLabel,
  tone = 'card',
  bordered = true,
}: CardProps) {
  const colors = useThemeColors();
  const backgroundColor =
    tone === 'accent' ? colors.accentSoft : tone === 'surface' ? colors.surface : colors.card;

  const contentStyle = [
    styles.card,
    {
      backgroundColor,
      borderColor: bordered ? colors.border : 'transparent',
      borderWidth: bordered ? 1 : 0,
      padding: padded ? layout.cardPadding : 0,
    },
    style,
  ];

  if (onPress) {
    return (
      <PressableScale onPress={onPress} accessibilityLabel={accessibilityLabel} style={contentStyle}>
        {children}
      </PressableScale>
    );
  }

  return <View style={contentStyle}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.xl,
    overflow: 'hidden',
  },
});
