import React from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '@/constants/spacing';
import { useThemeColors } from '@/providers/AppProvider';
import { AppText } from './AppText';
import { Button } from './Button';
import type { IconComponent } from './types';

interface EmptyStateProps {
  icon: IconComponent;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  compact?: boolean;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
  compact = false,
}: EmptyStateProps) {
  const colors = useThemeColors();
  return (
    <View style={[styles.container, compact && styles.compact]}>
      <View style={[styles.iconWrap, { backgroundColor: colors.accentSoft, borderColor: colors.accentBorder }]}>
        <Icon color={colors.accent} size={compact ? 22 : 28} strokeWidth={2} />
      </View>
      <AppText variant={compact ? 'h3' : 'h2'} center style={styles.title}>
        {title}
      </AppText>
      <AppText variant="small" tone="secondary" center style={styles.description}>
        {description}
      </AppText>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} variant="outline" size="sm" style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing.lg,
  },
  compact: {
    paddingVertical: spacing.lg,
  },
  iconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  title: {
    marginBottom: 4,
  },
  description: {
    maxWidth: 280,
    lineHeight: 19,
  },
  action: {
    marginTop: spacing.md,
  },
});
