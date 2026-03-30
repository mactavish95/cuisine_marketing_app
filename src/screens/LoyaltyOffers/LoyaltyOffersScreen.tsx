/**
 * Loyalty & Offers screen: tier system display, points/streak rules,
 * neighborhood bonus zones, and partner missions.
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import {
  LOYALTY_TIERS,
  NEIGHBORHOOD_ZONES,
  STREAK_RULES,
  PARTNER_MISSIONS,
} from '../../data/loyaltyRules';

const TABS = ['Tiers', 'Streaks', 'Zones', 'Missions'];

export default function LoyaltyOffersScreen() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.tabBar}>
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === i && styles.tabActive]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {activeTab === 0 && <TiersTab />}
        {activeTab === 1 && <StreaksTab />}
        {activeTab === 2 && <ZonesTab />}
        {activeTab === 3 && <MissionsTab />}
        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

function TiersTab() {
  const tierIcons: Record<string, string> = {
    Bronze: 'medal',
    Silver: 'medal-outline',
    Gold: 'trophy',
    Platinum: 'crown',
  };

  return (
    <View>
      <View style={styles.intro}>
        <MaterialCommunityIcons name="information-outline" size={16} color="#9E9E9E" />
        <Text style={styles.introText}>
          Customers earn 1 point per $1 spent. Higher tiers unlock multipliers, free items, and exclusive access.
        </Text>
      </View>

      {LOYALTY_TIERS.map(tier => (
        <View key={tier.name} style={[styles.tierCard, { borderTopColor: tier.color }]}>
          <View style={styles.tierHeader}>
            <MaterialCommunityIcons name={tierIcons[tier.name] as any} size={36} color={tier.color} />
            <View style={styles.tierHeaderInfo}>
              <Text style={[styles.tierName, { color: tier.color }]}>{tier.name}</Text>
              <Text style={styles.tierRange}>
                {tier.minPoints.toLocaleString()}
                {tier.maxPoints ? `–${tier.maxPoints.toLocaleString()}` : '+'} pts
              </Text>
            </View>
            <View style={[styles.tierBadge, { backgroundColor: tier.color + '22' }]}>
              <Text style={[styles.tierBadgeText, { color: tier.color }]}>
                {tier.name === 'Bronze' ? '1x' : tier.name === 'Silver' ? '1.5x' : tier.name === 'Gold' ? '2x' : '3x'}
              </Text>
              <Text style={[styles.tierBadgeSub, { color: tier.color }]}>pts/dollar</Text>
            </View>
          </View>

          <Text style={styles.perksLabel}>Perks</Text>
          {tier.perks.map((perk, i) => (
            <View key={i} style={styles.perkRow}>
              <MaterialCommunityIcons name="check-circle" size={14} color={tier.color} />
              <Text style={styles.perkText}>{perk}</Text>
            </View>
          ))}

          <View style={[styles.streakBox, { borderColor: tier.color + '44' }]}>
            <MaterialCommunityIcons name="lightning-bolt" size={14} color={tier.color} />
            <Text style={styles.streakBoxText}>{tier.streakBonus}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function StreaksTab() {
  return (
    <View>
      <View style={styles.intro}>
        <MaterialCommunityIcons name="information-outline" size={16} color="#9E9E9E" />
        <Text style={styles.introText}>
          Streak bonuses reward customers who order consecutively each week — increasing loyalty and visit frequency.
        </Text>
      </View>
      {STREAK_RULES.map((rule, i) => (
        <View key={i} style={styles.streakCard}>
          <View style={styles.streakWeekCircle}>
            <Text style={styles.streakWeekNum}>{rule.weeks}</Text>
            <Text style={styles.streakWeekLabel}>wks</Text>
          </View>
          <View style={styles.streakInfo}>
            <Text style={styles.streakBadgeLabel}>{rule.badge}</Text>
            <Text style={styles.streakReward}>{rule.reward}</Text>
          </View>
          <MaterialCommunityIcons name="fire" size={24} color={streakFireColor(i)} />
        </View>
      ))}
    </View>
  );
}

function ZonesTab() {
  return (
    <View>
      <View style={styles.intro}>
        <MaterialCommunityIcons name="information-outline" size={16} color="#9E9E9E" />
        <Text style={styles.introText}>
          Neighborhood bonus zones reward customers in key Vancouver communities with extra points,
          stabilizing delivery supply and building local loyalty.
        </Text>
      </View>
      {NEIGHBORHOOD_ZONES.map(zone => (
        <View key={zone.name} style={styles.zoneCard}>
          <View style={styles.zoneHeader}>
            <MaterialCommunityIcons name="map-marker" size={22} color="#E8472A" />
            <Text style={styles.zoneName}>{zone.name}</Text>
            <View style={styles.multiplierBadge}>
              <Text style={styles.multiplierText}>{zone.bonusMultiplier}x</Text>
            </View>
          </View>
          <Text style={styles.zoneCommunity}>{zone.community}</Text>
          <Text style={styles.zoneNotes}>{zone.notes}</Text>
        </View>
      ))}
    </View>
  );
}

function MissionsTab() {
  const tierColors: Record<string, string> = {
    Bronze: '#CD7F32',
    Silver: '#A8A9AD',
    Gold: '#FFD700',
    Platinum: '#E5E4E2',
  };

  return (
    <View>
      <View style={styles.intro}>
        <MaterialCommunityIcons name="information-outline" size={16} color="#9E9E9E" />
        <Text style={styles.introText}>
          Partner missions let customers earn bonus points through special actions —
          reviews, social shares, and event attendance.
        </Text>
      </View>
      {PARTNER_MISSIONS.map(mission => (
        <View key={mission.id} style={styles.missionCard}>
          <View style={styles.missionHeader}>
            <View style={styles.bonusBadge}>
              <MaterialCommunityIcons name="star" size={14} color="#FFD700" />
              <Text style={styles.bonusText}>+{mission.bonusPoints} pts</Text>
            </View>
            <Text style={styles.missionPartner}>{mission.partnerName}</Text>
          </View>
          <Text style={styles.missionTitle}>{mission.title}</Text>
          <Text style={styles.missionDesc}>{mission.description}</Text>
          <View style={styles.tierList}>
            <Text style={styles.tierListLabel}>Eligible for: </Text>
            {mission.eligibleTiers.map(tier => (
              <View key={tier} style={[styles.tierTag, { backgroundColor: (tierColors[tier] ?? '#9E9E9E') + '33' }]}>
                <Text style={[styles.tierTagText, { color: tierColors[tier] ?? '#9E9E9E' }]}>{tier}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.validUntil}>Valid until {mission.validUntil}</Text>
        </View>
      ))}
    </View>
  );
}

const streakFireColor = (i: number) =>
  ['#FF9800', '#FF6500', '#E8472A', '#C62828'][i] ?? '#E8472A';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#12122A' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  tab: { flex: 1, paddingVertical: 14, alignItems: 'center' },
  tabActive: { borderBottomWidth: 3, borderBottomColor: '#E8472A' },
  tabText: { color: '#9E9E9E', fontSize: 12, fontWeight: '600' },
  tabTextActive: { color: '#E8472A' },
  container: { flex: 1, backgroundColor: '#12122A', paddingHorizontal: 16, paddingTop: 16 },
  intro: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  introText: { color: '#9E9E9E', fontSize: 13, lineHeight: 18, flex: 1 },
  tierCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderTopWidth: 3,
  },
  tierHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  tierHeaderInfo: { flex: 1, marginLeft: 12 },
  tierName: { fontSize: 20, fontWeight: '800' },
  tierRange: { color: '#9E9E9E', fontSize: 13, marginTop: 2 },
  tierBadge: { borderRadius: 10, padding: 10, alignItems: 'center' },
  tierBadgeText: { fontSize: 18, fontWeight: '800' },
  tierBadgeSub: { fontSize: 10, fontWeight: '600' },
  perksLabel: { color: '#9E9E9E', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 },
  perkRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6, gap: 8 },
  perkText: { color: '#CCCCCC', fontSize: 13, flex: 1, lineHeight: 18 },
  streakBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    padding: 8,
    marginTop: 10,
    gap: 8,
  },
  streakBoxText: { color: '#CCCCCC', fontSize: 12, flex: 1 },
  streakCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  streakWeekCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E8472A22',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 14,
    borderWidth: 2,
    borderColor: '#E8472A55',
  },
  streakWeekNum: { color: '#E8472A', fontSize: 20, fontWeight: '800' },
  streakWeekLabel: { color: '#E8472A', fontSize: 10, fontWeight: '600' },
  streakInfo: { flex: 1 },
  streakBadgeLabel: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginBottom: 4 },
  streakReward: { color: '#AAAAAA', fontSize: 13 },
  zoneCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  zoneHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  zoneName: { color: '#FFFFFF', fontSize: 16, fontWeight: '700', flex: 1, marginLeft: 8 },
  multiplierBadge: { backgroundColor: '#E8472A', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  multiplierText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  zoneCommunity: { color: '#9E9E9E', fontSize: 13, marginBottom: 6, marginLeft: 30 },
  zoneNotes: { color: '#AAAAAA', fontSize: 12, lineHeight: 16, marginLeft: 30 },
  missionCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  missionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 },
  bonusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFD70022',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
    gap: 4,
  },
  bonusText: { color: '#FFD700', fontSize: 13, fontWeight: '800' },
  missionPartner: { color: '#9E9E9E', fontSize: 12 },
  missionTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', marginBottom: 4 },
  missionDesc: { color: '#AAAAAA', fontSize: 13, lineHeight: 18, marginBottom: 10 },
  tierList: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6, marginBottom: 8 },
  tierListLabel: { color: '#9E9E9E', fontSize: 12 },
  tierTag: { borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2 },
  tierTagText: { fontSize: 11, fontWeight: '700' },
  validUntil: { color: '#666', fontSize: 11 },
  bottomPad: { height: 30 },
});
