/**
 * DonutChart: renders a donut/pie chart using react-native-gifted-charts.
 * Works with Expo Go via react-native-svg (no Skia required).
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PieChart } from 'react-native-gifted-charts';

export interface DonutChartDatum {
  label: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DonutChartDatum[];
  size?: number;
  innerRadius?: number | string;
  showLegend?: boolean;
}

export default function DonutChart({
  data,
  size = 220,
  innerRadius = '58%',
  showLegend = true,
}: DonutChartProps) {
  const radius = size / 2;
  const innerR =
    typeof innerRadius === 'string'
      ? radius * (parseFloat(innerRadius) / 100)
      : innerRadius;

  const chartData = data.map(d => ({
    value: d.value,
    color: d.color,
    text: `${d.value}%`,
    textColor: '#FFFFFF',
    textSize: 10,
  }));

  return (
    <View style={styles.container}>
      <View style={styles.chartRow}>
        <PieChart
          data={chartData}
          donut
          radius={radius}
          innerRadius={innerR}
          isAnimated
          strokeColor="#12122A"
          strokeWidth={2}
        />
      </View>
      {showLegend ? (
        <View style={styles.legend}>
          {data.map(item => (
            <View key={item.label} style={styles.legendRow}>
              <View style={[styles.dot, { backgroundColor: item.color }]} />
              <Text style={styles.legendLabel}>{item.label}</Text>
              <Text style={styles.legendValue}>{item.value}%</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 12,
  },
  chartRow: {
    alignItems: 'center',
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
