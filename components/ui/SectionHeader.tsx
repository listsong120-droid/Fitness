import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/constants/spacing';
import { AppText } from './AppText';
import { PressableScale } from './PressableScale';
import type { IconComponent } from './types';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: IconComponent;
}

export function SectionHeader({ title, subtitle, actionLabel, onAction, icon: Icon }: SectionHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.textBlock}>
        <AppText variant="h2">{title}</AppText>
        {subtitle ? (
          <AppText variant="small" tone="secondary" style={styles.subtitle}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
      {actionLabel && onAction ? (
        <PressableScale onPress={onAction} accessibilityLabel={actionLabel} style={styles.action}>
          <View style={styles.actionInner}>
            <AppText variant="small" tone="accent" style={styles.actionText}>
              {actionLabel}
            </AppText>
            {Icon ? <Icon color="#C6FF4D" size={14} strokeWidth={2.4} /> : null}
          </View>
        </PressableScale>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
  },
  textBlock: {
    flex: 1,
    paddingRight: spacing.md,
  },
  subtitle: {
    marginTop: 2,
  },
  action: {
    paddingVertical: 4,
  },
  actionInner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  actionText: {
    fontSize: 13,
  },
});
