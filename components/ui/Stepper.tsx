import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Minus, Plus } from 'lucide-react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from './AppText';
import { PressableScale } from './PressableScale';

interface StepperProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  formatValue?: (value: number) => string;
  label?: string;
}

export function Stepper({
  value,
  onChange,
  min,
  max,
  step = 1,
  formatValue,
  label,
}: StepperProps) {
  const colors = useThemeColors();
  const decrease = () => onChange(Math.max(min, Math.round((value - step) * 100) / 100));
  const increase = () => onChange(Math.min(max, Math.round((value + step) * 100) / 100));

  return (
    <View style={styles.row}>
      {label ? <AppText variant="small" tone="secondary">{label}</AppText> : null}
      <View style={styles.controls}>
        <PressableScale
          onPress={decrease}
          disabled={value <= min}
          accessibilityLabel="Decrease"
          style={[styles.button, { backgroundColor: colors.surface, borderColor: colors.border }, value <= min && styles.disabled]}
        >
          <Minus color={colors.textPrimary} size={16} strokeWidth={2.4} />
        </PressableScale>
        <View style={styles.valueWrap}>
          <AppText variant="h3">{formatValue ? formatValue(value) : `${value}`}</AppText>
        </View>
        <PressableScale
          onPress={increase}
          disabled={value >= max}
          accessibilityLabel="Increase"
          style={[styles.button, { backgroundColor: colors.surface, borderColor: colors.border }, value >= max && styles.disabled]}
        >
          <Plus color={colors.textPrimary} size={16} strokeWidth={2.4} />
        </PressableScale>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.35,
  },
  valueWrap: {
    minWidth: 68,
    alignItems: 'center',
  },
});
