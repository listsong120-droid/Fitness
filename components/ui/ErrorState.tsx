import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AlertTriangle } from 'lucide-react-native';
import { spacing } from '@/constants/spacing';
import { useThemeColors } from '@/providers/AppProvider';
import { AppText } from './AppText';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something went wrong',
  description = 'We could not load this part of your training data. Please try again.',
  onRetry,
}: ErrorStateProps) {
  const colors = useThemeColors();
  return (
    <View style={styles.container}>
      <View style={[styles.iconWrap, { backgroundColor: colors.errorSoft }]}>
        <AlertTriangle color={colors.error} size={26} strokeWidth={2} />
      </View>
      <AppText variant="h3" center>
        {title}
      </AppText>
      <AppText variant="small" tone="secondary" center style={styles.description}>
        {description}
      </AppText>
      {onRetry ? (
        <Button label="Try again" onPress={onRetry} variant="secondary" size="sm" style={styles.action} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  iconWrap: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  description: {
    marginTop: 4,
    maxWidth: 280,
  },
  action: {
    marginTop: spacing.lg,
  },
});
