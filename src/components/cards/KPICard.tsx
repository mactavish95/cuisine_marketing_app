/**
 * KPI summary card for the Dashboard screen.
 * Displays a metric value, label, and optional trend indicator.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface KPICardProps {
  label: string;
  value: string;
  icon: string;
  color: string;
  trend?: string;
  trendUp?: boolean;
}

export default function KPICard({ label, value, icon, color, trend, trendUp }: KPICardProps) {
  return (
    <View style={[styles.card, { borderLeftColor: color }]}>
      <View style={styles.row}>
        <View style={[styles.iconWrap, { backgroundColor: color + '22' }]}>
          <MaterialCommunityIcons name={icon as any} size={24} color={color} />
        </View>
        <View style={styles.info}>
          <Text style={styles.label}>{label}</Text>
          <Text style={[styles.value, { color }]}>{value}</Text>
          {trend ? (
            <View style={styles.trendRow}>
              <MaterialCommunityIcons
                name={trendUp ? 'trending-up' : 'trending-down'}
                size={14}
                color={trendUp ? '#4CAF50' : '#F44336'}
              />
              <Text style={[styles.trend, { color: trendUp ? '#4CAF50' : '#F44336' }]}>
                {' '}{trend}
              </Text>
            </View>
          ) : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconWrap: {
    width: 48,
    height: 48,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
  },
  info: {
    flex: 1,
  },
  label: {
    color: '#9E9E9E',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 2,
  },
  value: {
    fontSize: 24,
    fontWeight: '800',
  },
  trendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 3,
  },
  trend: {
    fontSize: 12,
    fontWeight: '600',
  },
});
