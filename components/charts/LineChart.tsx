import React, { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop, Line } from 'react-native-svg';
import { useThemeColors } from '@/providers/AppProvider';
import { radius, spacing } from '@/constants/spacing';
import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import type { ChartDatum } from '@/types/workout';

interface LineChartProps {
  data: ChartDatum[];
  height?: number;
  area?: boolean;
  unit?: string;
  zeroBased?: boolean;
  interactive?: boolean;
  valueFormatter?: (value: number) => string;
}

/** SVG line/area chart with press-to-inspect points. */
export function LineChart({
  data,
  height = 150,
  area = false,
  unit = '',
  zeroBased = true,
  interactive = true,
  valueFormatter,
}: LineChartProps) {
  const colors = useThemeColors();
  const [width, setWidth] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const values = data.map((datum) => datum.value);
  const dataMax = values.length > 0 ? Math.max(...values) : 0;
  const dataMin = values.length > 0 ? Math.min(...values) : 0;
  const domainMin = zeroBased ? 0 : Math.max(0, Math.floor(dataMin - 1));
  const domainMax = dataMax === domainMin ? domainMin + 1 : Math.ceil(dataMax * 1.08);

  const points = useMemo(() => {
    if (width <= 0 || data.length === 0) return [];
    return data.map((datum, index) => {
      const x = data.length === 1 ? width / 2 : (index / (data.length - 1)) * width;
      const ratio = (datum.value - domainMin) / (domainMax - domainMin);
      const y = height - Math.max(0, Math.min(1, ratio)) * height;
      return { x, y };
    });
  }, [data, domainMax, domainMin, height, width]);

  const linePath = points.map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L${points[points.length - 1].x.toFixed(2)} ${height} L${points[0].x.toFixed(2)} ${height} Z`
      : '';

  const labelIndices = data.length <= 6
    ? data.map((_, index) => index)
    : [0, Math.floor((data.length - 1) / 2), data.length - 1];

  const activePoint = selected != null ? points[selected] : undefined;
  const activeDatum = selected != null ? data[selected] : undefined;
  const format = valueFormatter ?? ((value: number) => `${value}${unit ? ` ${unit}` : ''}`);

  return (
    <View>
      <View style={styles.headerRow}>
        <AppText variant="small" tone="secondary">
          {activeDatum ? activeDatum.label : 'Peak'}
        </AppText>
        <AppText variant="small" tone="accent">
          {activeDatum ? format(activeDatum.value) : format(dataMax)}
        </AppText>
      </View>

      <View style={{ height }} onLayout={(event) => setWidth(event.nativeEvent.layout.width)}>
        {width > 0 ? (
          <Svg width={width} height={height}>
            <Defs>
              <LinearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
                <Stop offset="0" stopColor={colors.accent} stopOpacity={0.32} />
                <Stop offset="1" stopColor={colors.accent} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            {[0.25, 0.5, 0.75].map((tick) => (
              <Line
                key={tick}
                x1={0}
                x2={width}
                y1={height * tick}
                y2={height * tick}
                stroke={colors.border}
                strokeWidth={1}
                strokeDasharray="3 6"
              />
            ))}
            {area && areaPath ? <Path d={areaPath} fill="url(#lineFill)" /> : null}
            {linePath ? (
              <Path
                d={linePath}
                stroke={colors.accent}
                strokeWidth={2.5}
                fill="none"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            ) : null}
            {activePoint ? (
              <Line
                x1={activePoint.x}
                x2={activePoint.x}
                y1={0}
                y2={height}
                stroke={colors.accentBorder}
                strokeWidth={1}
              />
            ) : null}
            {points.map((point, index) => {
              const isActive = selected === index;
              const isLast = index === points.length - 1;
              if (!isActive && !isLast) return null;
              return (
                <Circle
                  key={index}
                  cx={point.x}
                  cy={point.y}
                  r={isActive ? 5 : 3.5}
                  fill={isActive ? colors.accent : colors.background}
                  stroke={colors.accent}
                  strokeWidth={2}
                />
              );
            })}
          </Svg>
        ) : null}

        {interactive ? (
          <View style={styles.pressLayer}>
            {data.map((datum, index) => (
              <PressableScale
                key={`${datum.label}-${index}`}
                onPress={() => setSelected(selected === index ? null : index)}
                accessibilityLabel={`${datum.label}: ${format(datum.value)}`}
                haptic={false}
                style={styles.pressColumn}
              >
                <View style={styles.pressFill} />
              </PressableScale>
            ))}
          </View>
        ) : null}

        {activePoint && activeDatum ? (
          <View
            pointerEvents="none"
            style={[
              styles.tooltip,
              {
                left: Math.max(0, Math.min(width - 96, activePoint.x - 48)),
                top: Math.max(0, activePoint.y - 46),
                backgroundColor: colors.card,
                borderColor: colors.accentBorder,
              },
            ]}
          >
            <AppText variant="label" style={styles.tooltipLabel} tone="secondary">
              {activeDatum.label}
            </AppText>
            <AppText variant="h3" tone="accent" style={styles.tooltipValue}>
              {format(activeDatum.value)}
            </AppText>
          </View>
        ) : null}
      </View>

      <View style={styles.labels}>
        {labelIndices.map((index) => (
          <AppText key={index} variant="small" tone="muted" style={styles.axisLabel}>
            {data[index]?.label ?? ''}
          </AppText>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  pressLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
  },
  pressColumn: {
    flex: 1,
  },
  pressFill: {
    flex: 1,
  },
  tooltip: {
    position: 'absolute',
    minWidth: 92,
    paddingHorizontal: spacing.sm,
    paddingVertical: 5,
    borderRadius: radius.md,
    borderWidth: 1,
  },
  tooltipLabel: {
    fontSize: 9,
  },
  tooltipValue: {
    fontSize: 14,
  },
  labels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  axisLabel: {
    fontSize: 11,
  },
});
