/**
 * HorizontalBarChart: renders a horizontal bar chart using react-native-gifted-charts.
 * Works with Expo Go via react-native-svg (no Skia required).
 */

import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';

export interface HorizontalBarDatum {
  label: string;
  value: number;
  color?: string;
}

interface HorizontalBarChartProps {
  data: HorizontalBarDatum[];
  height?: number;
  barColor?: string;
  showLabels?: boolean;
}

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function HorizontalBarChart({
  data,
  height = 180,
  barColor = '#E8472A',
  showLabels = true,
}: HorizontalBarChartProps) {
  const chartData = data.map(d => ({
    value: d.value,
    label: d.label,
    frontColor: d.color ?? barColor,
    topLabelComponent: () => (
      <Text style={styles.topLabel}>{d.value}%</Text>
    ),
  }));

  return (
    <View style={styles.wrap}>
      <BarChart
        data={chartData}
        barWidth={18}
        height={height}
        noOfSections={4}
        barBorderRadius={4}
        xAxisColor="#2D2D44"
        yAxisColor="#2D2D44"
        xAxisLabelTextStyle={styles.axisLabel}
        yAxisTextStyle={styles.axisLabel}
        rulesColor="#2D2D44"
        backgroundColor="#1E1E35"
        isAnimated
        hideYAxisText={false}
        maxValue={100}
        stepValue={25}
        width={SCREEN_WIDTH - 80}
      />
      {showLabels ? (
        <View style={styles.labelsWrap}>
          {data.map(item => (
            <View key={item.label} style={styles.labelRow}>
              <View style={[styles.dot, { backgroundColor: item.color ?? barColor }]} />
              <Text style={styles.labelText} numberOfLines={1}>{item.label}</Text>
              <Text style={[styles.valueText, { color: item.color ?? barColor }]}>{item.value}%</Text>
            </View>
          ))}
        </View>
      ) : null}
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
  labelsWrap: {
    marginTop: 10,
    gap: 6,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  labelText: {
    color: '#BDBDBD',
    fontSize: 12,
    flex: 1,
  },
  valueText: {
    fontSize: 12,
    fontWeight: '700',
  },
});
