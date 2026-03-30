/**
 * SegmentDonutChart: donut chart with a center label overlay.
 * Uses react-native-gifted-charts — works with Expo Go via react-native-svg.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';

export interface SegmentDonutDatum {
  label: string;
  value: number;
  color: string;
}

interface SegmentDonutChartProps {
  segments: SegmentDonutDatum[];
  centerLabel?: string;
  centerValue?: string;
  size?: number;
}

export default function SegmentDonutChart({
  segments,
  centerLabel = 'Total',
  centerValue,
  size = 220,
}: SegmentDonutChartProps) {
  const total = segments.reduce((acc, s) => acc + s.value, 0);
  const displayValue = centerValue ?? String(total);
  const radius = size / 2;
  const innerRadius = radius * 0.62;

  const chartData = segments.map(s => ({
    value: s.value,
    color: s.color,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.chartRow}>
        <PieChart
          data={chartData}
          donut
          radius={radius}
          innerRadius={innerRadius}
          isAnimated
          strokeColor="#12122A"
          strokeWidth={2}
          centerLabelComponent={() => (
            <View style={styles.center}>
              <Text style={styles.centerLabel}>{centerLabel}</Text>
              <Text style={styles.centerValue}>{displayValue}</Text>
            </View>
          )}
        />
      </View>

      <View style={styles.legend}>
        {segments.map(s => (
          <View key={s.label} style={styles.legendRow}>
            <View style={[styles.dot, { backgroundColor: s.color }]} />
            <Text style={styles.legendLabel}>{s.label}</Text>
            <Text style={styles.legendValue}>{s.value}%</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
  },
  chartRow: {
    alignItems: 'center',
  },
  center: {
    alignItems: 'center',
  },
  centerLabel: {
    color: '#9E9E9E',
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  centerValue: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  legend: {
    marginTop: 12,
    gap: 8,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  legendLabel: {
    color: '#CCCCCC',
    fontSize: 12,
    flex: 1,
  },
  legendValue: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});
