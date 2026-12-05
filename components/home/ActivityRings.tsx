import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useThemeColors } from '@/providers/AppProvider';
import { AppText } from '@/components/ui/AppText';
import { ProgressRing } from '@/components/ui/ProgressRing';

interface ActivityRingsProps {
  calorieProgress: number;
  minuteProgress: number;
  stepProgress: number;
  centerValue: string;
  centerLabel: string;
  size?: number;
}

/** Three concentric progress rings: calories, active minutes and steps. */
export function ActivityRings({
  calorieProgress,
  minuteProgress,
  stepProgress,
  centerValue,
  centerLabel,
  size = 132,
}: ActivityRingsProps) {
  const colors = useThemeColors();
  const stroke = 9;
  const gap = 5;
  const middleSize = size - (stroke + gap) * 2;
  const innerSize = size - (stroke + gap) * 4;

  return (
    <View style={{ width: size, height: size }}>
      <View style={styles.layer}>
        <ProgressRing
          progress={calorieProgress}
          size={size}
          strokeWidth={stroke}
          color={colors.accent}
          trackColor={colors.surface}
        />
      </View>
      <View style={styles.layer}>
        <ProgressRing
          progress={minuteProgress}
          size={middleSize}
          strokeWidth={stroke}
          color={colors.info}
          trackColor={colors.surface}
          duration={1100}
        />
      </View>
      <View style={styles.layer}>
        <ProgressRing
          progress={stepProgress}
          size={innerSize}
          strokeWidth={stroke}
          color={colors.warning}
          trackColor={colors.surface}
          duration={1300}
        />
      </View>
      <View style={styles.center}>
        <AppText variant="h1" style={styles.value}>
          {centerValue}
        </AppText>
        <AppText variant="label" tone="muted" style={styles.label}>
          {centerLabel}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  center: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontSize: 22,
  },
  label: {
    fontSize: 9,
    marginTop: -1,
  },
});
