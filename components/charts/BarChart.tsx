import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import type { ChartDatum } from '@/types/workout';

interface BarChartProps {
  data: ChartDatum[];
  height?: number;
  unit?: string;
  interactive?: boolean;
}

function Bar({
  ratio,
  height,
  highlight,
  selected,
}: {
  ratio: number;
  height: number;
  highlight?: boolean;
  selected: boolean;
}) {
  const colors = useThemeColors();
  const value = useSharedValue(0);

  useEffect(() => {
    value.value = withTiming(Math.max(ratio, 0.02), {
      duration: 650,
      easing: Easing.out(Easing.cubic),
    });
  }, [ratio, value]);

  const animatedStyle = useAnimatedStyle(() => ({
    height: height * value.value,
  }));

  return (
    <Animated.View
      style={[
        styles.bar,
        {
          backgroundColor: highlight || selected ? colors.accent : colors.surfaceRaised,
          opacity: highlight || selected ? 1 : 0.85,
        },
        animatedStyle,
      ]}
    />
  );
}

export function BarChart({ data, height = 132, unit = 'min', interactive = true }: BarChartProps) {
  const colors = useThemeColors();
  const [selected, setSelected] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((datum) => datum.value));
  const trackHeight = height - 26;
  const active = selected != null ? data[selected] : undefined;
  const total = data.reduce((sum, datum) => sum + datum.value, 0);

  return (
    <View>
      <View style={styles.captionRow}>
        <AppText variant="small" tone="secondary" numberOfLines={1} style={styles.captionLeft}>
          {active ? `${active.label} · ${active.meta ?? `${active.value} ${unit}`}` : interactive ? 'Tap a bar for detail' : 'Daily minutes'}
        </AppText>
        <AppText variant="small" tone="accent">
          {active ? `${active.value} ${unit}` : `${Math.round(total)} ${unit}`}
        </AppText>
      </View>

      <View style={[styles.chart, { height }]}>
        {data.map((datum, index) => {
          const isActive = selected === index;
          return (
            <View key={`${datum.label}-${index}`} style={styles.column}>
              <PressableScale
                onPress={interactive ? () => setSelected(isActive ? null : index) : undefined}
                disabled={!interactive}
                accessibilityLabel={`${datum.label}: ${datum.value} ${unit}`}
                haptic={interactive}
                style={styles.barPressable}
              >
                <View style={[styles.barTrack, { height: trackHeight }]}>
                  <Bar
                    ratio={datum.value / max}
                    height={trackHeight}
                    highlight={datum.highlight}
                    selected={isActive}
                  />
                </View>
              </PressableScale>
              <AppText
                variant="small"
                color={datum.highlight ? colors.accent : colors.textMuted}
                style={styles.label}
              >
                {datum.label}
              </AppText>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  captionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.sm,
  },
  captionLeft: {
    flex: 1,
    fontSize: 11,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  column: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  barPressable: {
    width: '100%',
    alignItems: 'center',
  },
  barTrack: {
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  bar: {
    width: '62%',
    minWidth: 10,
    borderTopLeftRadius: radius.sm,
    borderTopRightRadius: radius.sm,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  label: {
    marginTop: 6,
    fontSize: 11,
  },
});
