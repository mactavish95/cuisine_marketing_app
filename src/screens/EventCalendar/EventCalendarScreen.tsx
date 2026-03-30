/**
 * Event Marketing Calendar screen: all 2026 Vancouver festivals pre-loaded,
 * campaign template slots, and booth eligibility indicators.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { differenceInDays, parseISO, format } from 'date-fns';

import { VANCOUVER_EVENTS_2026 } from '../../data/events';
import type { VancouverEvent } from '../../types';

const EVENT_TYPE_COLORS: Record<string, string> = {
  festival: '#E8472A',
  concert: '#9C27B0',
  fair: '#FF9800',
  cultural: '#4CAF50',
  sports: '#2196F3',
};

const EVENT_TYPE_ICONS: Record<string, string> = {
  festival: 'party-popper',
  concert: 'music',
  fair: 'ferris-wheel',
  cultural: 'earth',
  sports: 'soccer',
};

export default function EventCalendarScreen() {
  const [selectedEvent, setSelectedEvent] = useState<VancouverEvent | null>(null);
  const [filterBooth, setFilterBooth] = useState(false);

  const events = filterBooth
    ? VANCOUVER_EVENTS_2026.filter(e => e.boothEligible)
    : VANCOUVER_EVENTS_2026;

  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.filterRow}>
        <Text style={styles.filterLabel}>2026 Vancouver Events ({events.length})</Text>
        <TouchableOpacity
          style={[styles.filterBtn, filterBooth && styles.filterBtnActive]}
          onPress={() => setFilterBooth(!filterBooth)}
        >
          <MaterialCommunityIcons name="store" size={16} color={filterBooth ? '#FFFFFF' : '#9E9E9E'} />
          <Text style={[styles.filterBtnText, filterBooth && styles.filterBtnTextActive]}>Booth Only</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {sortedEvents.map(event => {
          const today = new Date();
          const start = parseISO(event.startDate);
          const daysUntil = differenceInDays(start, today);
          const isPast = daysUntil < 0;
          const color = EVENT_TYPE_COLORS[event.type] ?? '#E8472A';
          const icon = EVENT_TYPE_ICONS[event.type] ?? 'calendar';

          return (
            <TouchableOpacity
              key={event.id}
              style={[styles.eventCard, isPast && styles.eventCardPast]}
              onPress={() => setSelectedEvent(event)}
              activeOpacity={0.85}
            >
              <View style={[styles.typeIcon, { backgroundColor: color + '22' }]}>
                <MaterialCommunityIcons name={icon as any} size={22} color={color} />
              </View>

              <View style={styles.eventInfo}>
                <View style={styles.eventTitleRow}>
                  <Text style={[styles.eventName, isPast && styles.pastText]} numberOfLines={1}>
                    {event.name}
                  </Text>
                  {event.boothEligible && (
                    <View style={styles.boothBadge}>
                      <MaterialCommunityIcons name="storefront" size={12} color="#4CAF50" />
                      <Text style={styles.boothBadgeText}>Booth</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.eventDate, { color }]}>{event.dateRange}</Text>
                <Text style={styles.eventLocation} numberOfLines={1}>
                  <MaterialCommunityIcons name="map-marker" size={12} color="#9E9E9E" />
                  {' '}{event.location}
                </Text>
              </View>

              <View style={styles.countdownWrap}>
                {isPast ? (
                  <Text style={styles.pastLabel}>Past</Text>
                ) : daysUntil === 0 ? (
                  <Text style={[styles.countdownNum, { color: '#E8472A' }]}>Today</Text>
                ) : (
                  <>
                    <Text style={styles.countdownNum}>{daysUntil}</Text>
                    <Text style={styles.countdownSub}>days</Text>
                  </>
                )}
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.bottomPad} />
      </ScrollView>

      {selectedEvent && (
        <EventDetailModal event={selectedEvent} onClose={() => setSelectedEvent(null)} />
      )}
    </SafeAreaView>
  );
}

function EventDetailModal({ event, onClose }: { event: VancouverEvent; onClose: () => void }) {
  const color = EVENT_TYPE_COLORS[event.type] ?? '#E8472A';
  const daysUntil = differenceInDays(parseISO(event.startDate), new Date());

  return (
    <Modal visible animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={[styles.modalBar, { backgroundColor: color }]} />

          <View style={styles.modalHeader}>
            <View style={{ flex: 1 }}>
              <Text style={styles.modalTitle}>{event.name}</Text>
              <Text style={[styles.modalDate, { color }]}>{event.dateRange}</Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <MaterialCommunityIcons name="close-circle" size={26} color="#9E9E9E" />
            </TouchableOpacity>
          </View>

          <View style={styles.modalMeta}>
            <MetaItem icon="map-marker" label={event.location} />
            <MetaItem icon="tag" label={event.type.charAt(0).toUpperCase() + event.type.slice(1)} />
            {event.boothEligible && <MetaItem icon="storefront" label="Booth eligible" color="#4CAF50" />}
            {daysUntil >= 0 && <MetaItem icon="clock-outline" label={`${daysUntil} days away`} />}
          </View>

          <SectionBlock title="Opportunity" color={color}>
            <Text style={styles.modalBodyText}>{event.opportunity}</Text>
          </SectionBlock>

          <SectionBlock title="Recommended Campaign" color="#FF9800">
            <Text style={styles.modalBodyText}>{event.recommendedCampaign}</Text>
          </SectionBlock>

          <SectionBlock title="Campaign Template" color="#2196F3">
            <Text style={styles.templateItem}>• Target Segment: Identify primary audience for this event</Text>
            <Text style={styles.templateItem}>• Platform: Instagram Reel or TikTok video (if cultural/festival)</Text>
            <Text style={styles.templateItem}>• Content: Authentic dish + event atmosphere</Text>
            <Text style={styles.templateItem}>• Offer: Limited-time event special or flyer discount</Text>
            <Text style={styles.templateItem}>• Post frequency: 3–5 days before event + day-of story</Text>
          </SectionBlock>

          <TouchableOpacity style={[styles.createCampaignBtn, { backgroundColor: color }]} onPress={onClose}>
            <MaterialCommunityIcons name="bullhorn" size={18} color="#FFFFFF" />
            <Text style={styles.createCampaignText}>Plan Campaign for this Event</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

function MetaItem({ icon, label, color = '#9E9E9E' }: { icon: string; label: string; color?: string }) {
  return (
    <View style={styles.metaItem}>
      <MaterialCommunityIcons name={icon as any} size={14} color={color} />
      <Text style={[styles.metaLabel, { color }]}>{label}</Text>
    </View>
  );
}

function SectionBlock({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <View style={styles.sectionBlock}>
      <Text style={[styles.sectionBlockTitle, { color }]}>{title}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#12122A' },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  filterLabel: { color: '#CCCCCC', fontSize: 13, fontWeight: '600' },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#12122A',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: '#2D2D44',
    gap: 6,
  },
  filterBtnActive: { backgroundColor: '#4CAF5044', borderColor: '#4CAF50' },
  filterBtnText: { color: '#9E9E9E', fontSize: 12, fontWeight: '600' },
  filterBtnTextActive: { color: '#4CAF50' },
  container: { flex: 1, backgroundColor: '#12122A', paddingHorizontal: 16, paddingTop: 12 },
  eventCard: {
    flexDirection: 'row',
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    alignItems: 'center',
  },
  eventCardPast: { opacity: 0.5 },
  typeIcon: {
    width: 46,
    height: 46,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventInfo: { flex: 1 },
  eventTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 2 },
  eventName: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', flex: 1 },
  pastText: { color: '#666666' },
  boothBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#4CAF5022',
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
    gap: 2,
  },
  boothBadgeText: { color: '#4CAF50', fontSize: 10, fontWeight: '700' },
  eventDate: { fontSize: 12, fontWeight: '600', marginBottom: 2 },
  eventLocation: { color: '#9E9E9E', fontSize: 12 },
  countdownWrap: { alignItems: 'center', minWidth: 44 },
  countdownNum: { color: '#FFFFFF', fontSize: 20, fontWeight: '800' },
  countdownSub: { color: '#9E9E9E', fontSize: 11 },
  pastLabel: { color: '#666', fontSize: 11, fontWeight: '600' },
  modalOverlay: { flex: 1, backgroundColor: '#000000CC', justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: '#1A1A2E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '85%',
  },
  modalBar: { width: 40, height: 4, borderRadius: 2, alignSelf: 'center', marginBottom: 16 },
  modalHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  modalTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800', lineHeight: 24 },
  modalDate: { fontSize: 13, fontWeight: '600', marginTop: 4 },
  modalMeta: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  metaLabel: { fontSize: 12, fontWeight: '500' },
  sectionBlock: { marginBottom: 14 },
  sectionBlockTitle: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 },
  modalBodyText: { color: '#CCCCCC', fontSize: 13, lineHeight: 18 },
  templateItem: { color: '#AAAAAA', fontSize: 12, lineHeight: 20 },
  createCampaignBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    padding: 14,
    gap: 8,
    marginTop: 4,
  },
  createCampaignText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  bottomPad: { height: 30 },
});
