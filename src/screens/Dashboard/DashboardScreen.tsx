/**
 * Home Dashboard screen: KPI cards, upcoming events alerts, and quick action buttons.
 * Shows a high-level overview for the restaurant marketing owner.
 */

import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { format, parseISO, differenceInDays } from 'date-fns';

import KPICard from '../../components/cards/KPICard';
import { SegmentDonutChart } from '../../components/charts';
import { getUpcomingEvents } from '../../data/events';
import { AGE_GROUPS } from '../../data/demographics';
import type { RootState } from '../../store';

const ageColor = (pct: number) =>
  pct >= 40 ? '#E8472A' : pct >= 25 ? '#FF9800' : pct >= 15 ? '#2196F3' : '#9E9E9E';

const UPCOMING_EVENTS = getUpcomingEvents(3);

const QUICK_ACTIONS = [
  { label: 'New Campaign', icon: 'bullhorn-outline', color: '#E8472A', screen: 'Campaigns' },
  { label: 'New Offer', icon: 'tag-plus-outline', color: '#FF9800', screen: 'Loyalty' },
  { label: 'View Segments', icon: 'account-group-outline', color: '#2196F3', screen: 'Segments' },
  { label: 'Event Calendar', icon: 'calendar-star', color: '#9C27B0', screen: 'Calendar' },
];

export default function DashboardScreen({ navigation }: any) {
  const campaigns = useSelector((state: RootState) => state.campaigns.campaigns);
  const offers = useSelector((state: RootState) => state.offers.offers);

  const activeCampaigns = campaigns.filter(c => c.status === 'active').length;
  const activeOffers = offers.filter(o => o.active).length;
  const nextEventName = UPCOMING_EVENTS[0]?.name.split(' ').slice(0, 2).join(' ') ?? 'TBA';

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.greeting}>Good morning, Arun</Text>
          <Text style={styles.subtitle}>Vancouver Vietnamese Restaurant · Marketing Hub</Text>
        </View>

        <Text style={styles.sectionTitle}>Overview</Text>
        <KPICard
          label="Active Campaigns"
          value={String(activeCampaigns)}
          icon="bullhorn"
          color="#E8472A"
          trend="+2 this week"
          trendUp
        />
        <KPICard
          label="Active Offers"
          value={String(activeOffers)}
          icon="tag-multiple"
          color="#FF9800"
          trend="All running"
          trendUp
        />
        <KPICard
          label="Customer Segments"
          value="4"
          icon="account-group"
          color="#2196F3"
        />
        <KPICard
          label="Upcoming Events"
          value={String(UPCOMING_EVENTS.length)}
          icon="calendar-star"
          color="#9C27B0"
          trend={`Next: ${nextEventName}`}
          trendUp
        />
        <Text style={styles.sectionTitle}>Customer Age Mix</Text>
        <SegmentDonutChart
          segments={AGE_GROUPS.map(group => ({
            label: group.label,
            value: group.percentage,
            color: ageColor(group.percentage),
          }))}
          centerLabel="Age Mix"
          centerValue="4 Groups"
          size={220}
        />

        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          {QUICK_ACTIONS.map(action => (
            <TouchableOpacity
              key={action.label}
              style={[styles.actionBtn, { borderColor: action.color + '55' }]}
              onPress={() => navigation.navigate(action.screen)}
              activeOpacity={0.8}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color + '22' }]}>
                <MaterialCommunityIcons name={action.icon as any} size={26} color={action.color} />
              </View>
              <Text style={styles.actionLabel}>{action.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Upcoming Events</Text>
        {UPCOMING_EVENTS.map(event => {
          const days = differenceInDays(parseISO(event.startDate), new Date());
          return (
            <TouchableOpacity
              key={event.id}
              style={styles.eventCard}
              onPress={() => navigation.navigate('Calendar')}
              activeOpacity={0.85}
            >
              <View style={styles.eventLeft}>
                <MaterialCommunityIcons
                  name={event.boothEligible ? 'store' : 'calendar-heart'}
                  size={22}
                  color="#9C27B0"
                />
              </View>
              <View style={styles.eventInfo}>
                <Text style={styles.eventName}>{event.name}</Text>
                <Text style={styles.eventDate}>{event.dateRange}</Text>
                <Text style={styles.eventOpportunity} numberOfLines={2}>
                  {event.opportunity}
                </Text>
              </View>
              <View style={styles.eventCountdown}>
                <Text style={styles.countdownNum}>{days < 0 ? '—' : days}</Text>
                <Text style={styles.countdownLabel}>days</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#12122A' },
  container: { flex: 1, backgroundColor: '#12122A', paddingHorizontal: 16 },
  hero: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
    marginBottom: 20,
  },
  greeting: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    color: '#9E9E9E',
    fontSize: 13,
    marginTop: 4,
  },
  sectionTitle: {
    color: '#E8472A',
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginTop: 4,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  actionBtn: {
    width: '47%',
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
  },
  actionIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  eventCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  eventLeft: {
    width: 40,
    height: 40,
    backgroundColor: '#9C27B022',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  eventInfo: { flex: 1 },
  eventName: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  eventDate: {
    color: '#9C27B0',
    fontSize: 12,
    marginVertical: 2,
  },
  eventOpportunity: {
    color: '#9E9E9E',
    fontSize: 12,
    lineHeight: 16,
  },
  eventCountdown: {
    alignItems: 'center',
    marginLeft: 10,
  },
  countdownNum: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
  },
  countdownLabel: {
    color: '#9E9E9E',
    fontSize: 11,
  },
  bottomPad: { height: 30 },
});
