import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from './AppText';
import type { IconComponent } from './types';

interface BadgeProps {
  label: string;
  tone?: 'accent' | 'neutral' | 'outline' | 'error';
  icon?: IconComponent;
}

export function Badge({ label, tone = 'accent', icon: Icon }: BadgeProps) {
  const colors = useThemeColors();
  const background =
    tone === 'accent' ? colors.accentSoft : tone === 'error' ? colors.errorSoft : colors.surface;
  const text =
    tone === 'accent' ? colors.accent : tone === 'error' ? colors.error : colors.textSecondary;
  const border = tone === 'outline' ? colors.border : 'transparent';

  return (
    <View style={[styles.badge, { backgroundColor: background, borderColor: border }]}>
      {Icon ? <Icon color={text} size={11} strokeWidth={2.4} /> : null}
      <AppText variant="label" color={text} style={styles.text}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.pill,
    borderWidth: 1,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 10,
    letterSpacing: 0.8,
  },
});
