/**
 * Offer Engine screen: segment-grouped offer list + extracted OfferForm modal.
 */

import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSelector, useDispatch } from 'react-redux';

import OfferCard from '../../components/cards/OfferCard';
import { OfferForm } from '../../components/forms';
import { addOffer, updateOffer, toggleOfferActive, deleteOffer } from '../../store/offerSlice';
import type { RootState } from '../../store';
import type { Offer } from '../../types';
import { SEGMENT_META } from '../../data/offerSuggestions';

export default function OfferEngineScreen() {
  const offers = useSelector((state: RootState) => state.offers.offers);
  const dispatch = useDispatch();

  const [filterSegment, setFilterSegment] = useState<string>('all');
  const [showBuilder, setShowBuilder] = useState(false);
  const [editingOffer, setEditingOffer] = useState<Offer | null>(null);

  const openNewBuilder = () => {
    setEditingOffer(null);
    setShowBuilder(true);
  };

  const openEditBuilder = (offer: Offer) => {
    setEditingOffer(offer);
    setShowBuilder(true);
  };

  const handleSaveOffer = (offer: Offer) => {
    if (editingOffer) {
      dispatch(updateOffer(offer));
    } else {
      dispatch(addOffer(offer));
    }
    setEditingOffer(null);
    setShowBuilder(false);
  };

  const handleDeleteOffer = (id: string) => {
    Alert.alert(
      'Delete Offer',
      'Are you sure you want to delete this offer? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => dispatch(deleteOffer(id)) },
      ]
    );
  };

  const filteredOffers =
    filterSegment === 'all'
      ? offers
      : offers.filter(o => o.targetSegment === filterSegment);

  const groupedBySegment = SEGMENT_META.map(seg => ({
    meta: seg,
    offers: filteredOffers.filter(o => o.targetSegment === seg.id),
  })).filter(g => g.offers.length > 0);

  const totalActive = offers.filter(o => o.active).length;

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.statsRow}>
        <StatChip label="Total Offers" value={offers.length} color="#E8472A" />
        <StatChip label="Active" value={totalActive} color="#4CAF50" />
        <StatChip label="Paused" value={offers.length - totalActive} color="#FF9800" />
        <StatChip label="Segments" value={new Set(offers.map(o => o.targetSegment)).size} color="#2196F3" />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        <TouchableOpacity
          style={[styles.filterChip, filterSegment === 'all' && styles.filterChipActive]}
          onPress={() => setFilterSegment('all')}
        >
          <Text style={[styles.filterChipText, filterSegment === 'all' && styles.filterChipTextActive]}>
            All ({offers.length})
          </Text>
        </TouchableOpacity>
        {SEGMENT_META.map(seg => {
          const count = offers.filter(o => o.targetSegment === seg.id).length;
          const isActive = filterSegment === seg.id;
          return (
            <TouchableOpacity
              key={seg.id}
              style={[
                styles.filterChip,
                isActive && { backgroundColor: seg.color + '22', borderColor: seg.color },
              ]}
              onPress={() => setFilterSegment(seg.id)}
            >
              <MaterialCommunityIcons
                name={seg.icon as any}
                size={14}
                color={isActive ? seg.color : '#9E9E9E'}
              />
              <Text style={[styles.filterChipText, isActive && { color: seg.color }]}>
                {seg.label} ({count})
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {groupedBySegment.length === 0 && (
          <View style={styles.emptyState}>
            <MaterialCommunityIcons name="tag-off-outline" size={48} color="#444" />
            <Text style={styles.emptyTitle}>No offers yet</Text>
            <Text style={styles.emptySubtitle}>Tap "New Offer" to create a custom offer for this segment</Text>
          </View>
        )}

        {groupedBySegment.map(({ meta, offers: segOffers }) => (
          <View key={meta.id} style={styles.segmentGroup}>
            <View style={[styles.segmentGroupHeader, { borderLeftColor: meta.color }]}>
              <View style={[styles.segmentIconWrap, { backgroundColor: meta.color + '22' }]}>
                <MaterialCommunityIcons name={meta.icon as any} size={18} color={meta.color} />
              </View>
              <View style={styles.segmentGroupInfo}>
                <Text style={[styles.segmentGroupName, { color: meta.color }]}>{meta.label}</Text>
                <Text style={styles.segmentGroupDesc} numberOfLines={1}>{meta.keyInsight}</Text>
              </View>
              <View style={styles.segmentCountBadges}>
                <View style={[styles.countBadge, { backgroundColor: '#4CAF5022' }]}>
                  <Text style={[styles.countBadgeText, { color: '#4CAF50' }]}>
                    {segOffers.filter(o => o.active).length} active
                  </Text>
                </View>
                <View style={[styles.countBadge, { backgroundColor: '#2D2D44' }]}>
                  <Text style={[styles.countBadgeText, { color: '#9E9E9E' }]}>
                    {segOffers.length} total
                  </Text>
                </View>
              </View>
            </View>

            {segOffers.map(offer => (
              <OfferCard
                key={offer.id}
                offer={offer}
                onToggle={id => dispatch(toggleOfferActive(id))}
                onEdit={() => openEditBuilder(offer)}
                onDelete={() => handleDeleteOffer(offer.id)}
              />
            ))}
          </View>
        ))}
        <View style={styles.bottomPad} />
      </ScrollView>

      <TouchableOpacity style={styles.fab} onPress={openNewBuilder} activeOpacity={0.85}>
        <MaterialCommunityIcons name="plus" size={26} color="#FFFFFF" />
        <Text style={styles.fabText}>New Offer</Text>
      </TouchableOpacity>

      <OfferForm
        visible={showBuilder}
        onClose={() => {
          setShowBuilder(false);
          setEditingOffer(null);
        }}
        onSave={handleSaveOffer}
        editOffer={editingOffer}
      />
    </SafeAreaView>
  );
}

function StatChip({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <View style={[styles.statChip, { borderTopColor: color }]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#12122A' },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
    gap: 8,
  },
  statChip: {
    flex: 1,
    backgroundColor: '#1E1E35',
    borderRadius: 8,
    padding: 8,
    alignItems: 'center',
    borderTopWidth: 2,
  },
  statValue: { fontSize: 18, fontWeight: '800' },
  statLabel: { color: '#9E9E9E', fontSize: 10, marginTop: 2, textAlign: 'center' },
  filterScroll: { maxHeight: 52, backgroundColor: '#1A1A2E' },
  filterContent: { paddingHorizontal: 12, paddingVertical: 8, gap: 8, alignItems: 'center' },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#2D2D44',
    gap: 5,
  },
  filterChipActive: { backgroundColor: '#E8472A22', borderColor: '#E8472A' },
  filterChipText: { color: '#9E9E9E', fontSize: 12, fontWeight: '600' },
  filterChipTextActive: { color: '#E8472A' },
  container: { flex: 1, backgroundColor: '#12122A', paddingHorizontal: 16, paddingTop: 8 },
  segmentGroup: { marginBottom: 8 },
  segmentGroupHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 3,
    paddingLeft: 10,
    marginBottom: 8,
    marginTop: 12,
    gap: 10,
  },
  segmentIconWrap: { width: 34, height: 34, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  segmentGroupInfo: { flex: 1 },
  segmentGroupName: { fontSize: 14, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  segmentGroupDesc: { color: '#9E9E9E', fontSize: 11, marginTop: 1 },
  segmentCountBadges: { flexDirection: 'row', gap: 4 },
  countBadge: { borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  countBadgeText: { fontSize: 10, fontWeight: '700' },
  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyTitle: { color: '#555', fontSize: 16, fontWeight: '700', marginTop: 12 },
  emptySubtitle: { color: '#444', fontSize: 13, textAlign: 'center', marginTop: 6, lineHeight: 18 },
  fab: {
    position: 'absolute',
    bottom: 24,
    right: 20,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8472A',
    borderRadius: 28,
    paddingHorizontal: 20,
    paddingVertical: 14,
    gap: 8,
    shadowColor: '#E8472A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  fabText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  bottomPad: { height: 90 },
});
