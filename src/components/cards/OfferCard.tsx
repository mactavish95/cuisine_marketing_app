/**
 * Offer card — displays offer title, segment, discount badge, conditions,
 * time window, dietary tags, recommended dishes, and action buttons (toggle/edit/delete).
 */

import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Offer } from '../../types';

const SEGMENT_COLORS: Record<string, string> = {
  student: '#FF9800',
  young_professional: '#2196F3',
  family: '#4CAF50',
  senior: '#9C27B0',
  gym_goer: '#F44336',
  cyclist: '#009688',
  runner: '#FFC107',
  gamer: '#00BCD4',
  gardener: '#8BC34A',
};

const SEGMENT_ICONS: Record<string, string> = {
  student: 'school',
  young_professional: 'briefcase',
  family: 'home-heart',
  senior: 'account-clock',
  gym_goer: 'dumbbell',
  cyclist: 'bike',
  runner: 'run',
  gamer: 'controller-classic',
  gardener: 'leaf',
};

const SEGMENT_LABELS: Record<string, string> = {
  student: 'Student',
  young_professional: 'Young Professional',
  family: 'Family',
  senior: 'Senior',
  gym_goer: 'Gym Goer',
  cyclist: 'Cyclist',
  runner: 'Runner',
  gamer: 'Gamer',
  gardener: 'Gardener',
};

interface OfferCardProps {
  offer: Offer;
  onToggle?: (id: string) => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

export default function OfferCard({ offer, onToggle, onEdit, onDelete }: OfferCardProps) {
  const [expanded, setExpanded] = useState(false);
  const color = SEGMENT_COLORS[offer.targetSegment] ?? '#E8472A';
  const segIcon = SEGMENT_ICONS[offer.targetSegment] ?? 'tag';
  const segLabel = SEGMENT_LABELS[offer.targetSegment] ?? offer.targetSegment.replace(/_/g, ' ');

  const discountLabel =
    offer.discountType === 'percentage'
      ? `${offer.discountValue}% OFF`
      : offer.discountType === 'fixed'
      ? `$${offer.discountValue} OFF`
      : `FREE: ${offer.discountValue}`;

  return (
    <View style={[styles.card, { opacity: offer.active ? 1 : 0.6, borderLeftColor: color }]}>
      {/* Header row */}
      <View style={styles.header}>
        <View style={[styles.discountBadge, { backgroundColor: color }]}>
          <Text style={styles.discountText}>{discountLabel}</Text>
        </View>
        <View style={styles.headerMid}>
          <MaterialCommunityIcons name={segIcon as any} size={13} color={color} />
          <Text style={[styles.segmentTag, { color }]}>{segLabel.toUpperCase()}</Text>
        </View>
        <View style={styles.headerActions}>
          {onToggle && (
            <Switch
              value={offer.active}
              onValueChange={() => onToggle(offer.id)}
              trackColor={{ false: '#333', true: color + '66' }}
              thumbColor={offer.active ? color : '#888'}
              style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
            />
          )}
        </View>
      </View>

      {/* Title + description */}
      <Text style={styles.title}>{offer.title}</Text>
      {offer.description ? (
        <Text style={styles.description} numberOfLines={expanded ? undefined : 2}>
          {offer.description}
        </Text>
      ) : null}

      {/* Time window */}
      {(offer.timeStart || offer.timeEnd) && (
        <View style={styles.infoRow}>
          <MaterialCommunityIcons name="clock-outline" size={13} color="#9E9E9E" />
          <Text style={styles.infoText}>
            {offer.timeStart ?? '—'} – {offer.timeEnd ?? '—'}
          </Text>
          <View style={styles.daysWrap}>
            <MaterialCommunityIcons name="calendar-week" size={13} color="#9E9E9E" />
            <Text style={styles.infoText} numberOfLines={1}>
              {offer.validDays.map(d => d.slice(0, 3)).join(' · ')}
            </Text>
          </View>
        </View>
      )}

      {!offer.timeStart && (
        <View style={styles.infoRow}>
          <MaterialCommunityIcons name="calendar-week" size={13} color="#9E9E9E" />
          <Text style={styles.infoText}>{offer.validDays.join(', ')}</Text>
        </View>
      )}

      {/* Conditions */}
      {offer.conditions.length > 0 && (
        <View style={styles.conditionsWrap}>
          {(expanded ? offer.conditions : offer.conditions.slice(0, 2)).map((c, i) => (
            <View key={i} style={styles.conditionRow}>
              <MaterialCommunityIcons name="check-circle-outline" size={13} color={color} />
              <Text style={styles.conditionText}>{c}</Text>
            </View>
          ))}
          {!expanded && offer.conditions.length > 2 && (
            <Text style={[styles.moreText, { color }]}>+{offer.conditions.length - 2} more conditions</Text>
          )}
        </View>
      )}

      {/* Expanded detail sections */}
      {expanded && (
        <>
          {/* Dietary tags */}
          {offer.dietaryTags && offer.dietaryTags.length > 0 && (
            <View style={styles.expandSection}>
              <Text style={styles.expandSectionLabel}>Dietary Tags</Text>
              <View style={styles.tagRow}>
                {offer.dietaryTags.map((tag, i) => (
                  <View key={i} style={[styles.tagChip, { backgroundColor: color + '22', borderColor: color + '55' }]}>
                    <Text style={[styles.tagChipText, { color }]}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Recommended dishes */}
          {offer.recommendedDishes && offer.recommendedDishes.length > 0 && (
            <View style={styles.expandSection}>
              <Text style={styles.expandSectionLabel}>Recommended Dishes</Text>
              {offer.recommendedDishes.map((dish, i) => (
                <View key={i} style={styles.dishRow}>
                  <MaterialCommunityIcons name="food" size={13} color="#FF9800" />
                  <Text style={styles.dishText}>{dish}</Text>
                </View>
              ))}
            </View>
          )}
        </>
      )}

      {/* Footer: status + expand + edit/delete */}
      <View style={styles.footer}>
        <View style={[styles.statusBadge, { backgroundColor: offer.active ? '#4CAF5022' : '#FF980022' }]}>
          <MaterialCommunityIcons
            name={offer.active ? 'check-circle' : 'pause-circle'}
            size={13}
            color={offer.active ? '#4CAF50' : '#FF9800'}
          />
          <Text style={[styles.statusText, { color: offer.active ? '#4CAF50' : '#FF9800' }]}>
            {offer.active ? 'Active' : 'Paused'}
          </Text>
        </View>

        <TouchableOpacity style={styles.expandBtn} onPress={() => setExpanded(e => !e)}>
          <MaterialCommunityIcons
            name={expanded ? 'chevron-up' : 'chevron-down'}
            size={16}
            color="#9E9E9E"
          />
          <Text style={styles.expandBtnText}>{expanded ? 'Less' : 'More'}</Text>
        </TouchableOpacity>

        <View style={styles.actionBtns}>
          {onEdit && (
            <TouchableOpacity style={styles.iconBtn} onPress={onEdit}>
              <MaterialCommunityIcons name="pencil" size={16} color="#2196F3" />
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity style={styles.iconBtn} onPress={onDelete}>
              <MaterialCommunityIcons name="trash-can-outline" size={16} color="#666" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderLeftWidth: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    gap: 8,
  },
  discountBadge: {
    borderRadius: 7,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  discountText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  headerMid: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 4,
  },
  segmentTag: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
  },
  description: {
    color: '#AAAAAA',
    fontSize: 12,
    lineHeight: 17,
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 6,
  },
  infoText: {
    color: '#9E9E9E',
    fontSize: 12,
  },
  daysWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginLeft: 10,
    flex: 1,
  },
  conditionsWrap: {
    marginBottom: 8,
  },
  conditionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 6,
    marginBottom: 3,
  },
  conditionText: {
    color: '#BBBBBB',
    fontSize: 12,
    flex: 1,
    lineHeight: 16,
  },
  moreText: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: 2,
  },
  expandSection: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#2D2D44',
  },
  expandSectionLabel: {
    color: '#9E9E9E',
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tagChip: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderWidth: 1,
  },
  tagChipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  dishRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  dishText: {
    color: '#CCCCCC',
    fontSize: 12,
    lineHeight: 16,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#2D2D44',
    gap: 8,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 4,
    gap: 4,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '700',
  },
  expandBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#252540',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 3,
  },
  expandBtnText: {
    color: '#9E9E9E',
    fontSize: 11,
    fontWeight: '600',
  },
  actionBtns: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
    gap: 4,
  },
  iconBtn: {
    backgroundColor: '#252540',
    borderRadius: 6,
    padding: 6,
  },
});
