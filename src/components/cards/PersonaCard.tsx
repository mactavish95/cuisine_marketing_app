/**
 * Persona profile card used in the Customer Segments screen.
 * Displays name, occupation, location, food preferences and motivations.
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Persona } from '../../types';

const SEGMENT_COLORS: Record<string, string> = {
  student: '#FF9800',
  young_professional: '#2196F3',
  family: '#4CAF50',
  senior: '#9C27B0',
};

const SEGMENT_ICONS: Record<string, string> = {
  student: 'school',
  young_professional: 'briefcase',
  family: 'home-heart',
  senior: 'account-clock',
};

interface PersonaCardProps {
  persona: Persona;
}

export default function PersonaCard({ persona }: PersonaCardProps) {
  const [expanded, setExpanded] = useState(false);
  const color = SEGMENT_COLORS[persona.segment] ?? '#E8472A';
  const icon = SEGMENT_ICONS[persona.segment] ?? 'account';

  return (
    <TouchableOpacity
      style={[styles.card, { borderTopColor: color }]}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.85}
    >
      <View style={styles.header}>
        <View style={[styles.avatar, { backgroundColor: color + '22' }]}>
          <MaterialCommunityIcons name={icon as any} size={28} color={color} />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{persona.name}</Text>
          <Text style={styles.sub}>{persona.occupation} · Age {persona.age}</Text>
          <View style={[styles.badge, { backgroundColor: color }]}>
            <Text style={styles.badgeText}>{persona.segment.replace('_', ' ').toUpperCase()}</Text>
          </View>
        </View>
        <MaterialCommunityIcons
          name={expanded ? 'chevron-up' : 'chevron-down'}
          size={22}
          color="#9E9E9E"
        />
      </View>

      {expanded && (
        <View style={styles.details}>
          <DetailRow icon="map-marker" label="Location" value={persona.location} />
          <DetailRow icon="currency-usd" label="Income" value={persona.incomeLevel} />
          <DetailRow icon="account-multiple" label="Family Size" value={String(persona.familySize)} />

          <Text style={styles.sectionLabel}>Food Preferences</Text>
          {persona.foodPreferences.map((pref, i) => (
            <Text key={i} style={styles.bullet}>• {pref}</Text>
          ))}

          <Text style={styles.sectionLabel}>Motivations</Text>
          {persona.motivations.map((m, i) => (
            <Text key={i} style={styles.bullet}>• {m}</Text>
          ))}

          <View style={[styles.patternBox, { borderColor: color + '44' }]}>
            <MaterialCommunityIcons name="chart-timeline-variant" size={16} color={color} />
            <Text style={styles.patternText}>{persona.behavioralPattern}</Text>
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
}

function DetailRow({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <MaterialCommunityIcons name={icon as any} size={16} color="#9E9E9E" />
      <Text style={styles.detailLabel}>{label}: </Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderTopWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  headerInfo: {
    flex: 1,
  },
  name: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  sub: {
    color: '#9E9E9E',
    fontSize: 13,
    marginVertical: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginTop: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  details: {
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#2D2D44',
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  detailLabel: {
    color: '#9E9E9E',
    fontSize: 13,
    marginLeft: 6,
  },
  detailValue: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
    flex: 1,
  },
  sectionLabel: {
    color: '#E8472A',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  bullet: {
    color: '#CCCCCC',
    fontSize: 13,
    lineHeight: 20,
  },
  patternBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#252540',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
    borderWidth: 1,
  },
  patternText: {
    color: '#CCCCCC',
    fontSize: 13,
    marginLeft: 8,
    flex: 1,
    lineHeight: 18,
  },
});
