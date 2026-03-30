/**
 * VerticalBarChart: renders a vertical bar chart using react-native-gifted-charts.
 * Works with Expo Go via react-native-svg (no Skia required).
 */

import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

export interface VerticalBarDatum {
  label: string;
  value: number;
  color?: string;
}

interface VerticalBarChartProps {
  data: VerticalBarDatum[];
  height?: number;
  barColor?: string;
}

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function VerticalBarChart({
  data,
  height = 210,
  barColor = '#2196F3',
}: VerticalBarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value), 10);

  const chartData = data.map(d => ({
    value: d.value,
    label: d.label,
    frontColor: d.color ?? barColor,
    topLabelComponent: () => (
      <Text style={styles.topLabel}>{d.value}</Text>
    ),
  }));

  return (
    <View style={styles.wrap}>
      <BarChart
        data={chartData}
        barWidth={28}
        height={height}
        noOfSections={4}
        barBorderRadius={5}
        xAxisColor="#2D2D44"
        yAxisColor="#2D2D44"
        xAxisLabelTextStyle={styles.axisLabel}
        yAxisTextStyle={styles.axisLabel}
        rulesColor="#2D2D44"
        backgroundColor="#1E1E35"
        isAnimated
        maxValue={maxValue}
        width={SCREEN_WIDTH - 80}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 10,
    overflow: 'hidden',
  },
  axisLabel: {
    color: '#9E9E9E',
    fontSize: 9,
  },
  topLabel: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    marginBottom: 2,
  },
});
