/**
 * Customer Segments screen: age group breakdown, phone usage donut, social media
 * bar chart, persona cards, ethnicity-dietary matrix, and behavioral flowchart summary.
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

import PersonaCard from '../../components/cards/PersonaCard';
import { DonutChart, HorizontalBarChart } from '../../components/charts';
import {
  AGE_GROUPS,
  PHONE_USAGE,
  SOCIAL_PLATFORMS,
  COMMUNITY_AREAS,
  LIFESTYLE_SEGMENTS,
} from '../../data/demographics';
import { PERSONAS } from '../../data/personas';
import { ETHNIC_GROUPS, RELIGION_RULES } from '../../data/dietary';

const TABS = ['Demographics', 'Personas', 'Ethnicity', 'Lifestyle'];

const TAB_COLORS = ['#E8472A', '#2196F3', '#4CAF50', '#FF9800'];

export default function CustomerSegmentsScreen() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.tabBar}>
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === i && { borderBottomColor: TAB_COLORS[i], borderBottomWidth: 3 }]}
            onPress={() => setActiveTab(i)}
          >
            <Text style={[styles.tabText, activeTab === i && { color: TAB_COLORS[i] }]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {activeTab === 0 && <DemographicsTab />}
        {activeTab === 1 && <PersonasTab />}
        {activeTab === 2 && <EthnicityTab />}
        {activeTab === 3 && <LifestyleTab />}
        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

function DemographicsTab() {
  return (
    <View>
      <SectionHeader title="Community Areas" icon="map-marker-multiple" color="#E8472A" />
      {COMMUNITY_AREAS.map(area => (
        <View key={area.name} style={styles.areaCard}>
          <Text style={styles.areaName}>{area.name}</Text>
          <Text style={styles.areaDesc}>{area.description}</Text>
          <View style={styles.tagRow}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{area.dominantEthnicity}</Text>
            </View>
          </View>
          <Text style={styles.areaOpportunity}>
            <MaterialCommunityIcons name="lightbulb-outline" size={13} color="#FF9800" />
            {' '}{area.keyOpportunity}
          </Text>
        </View>
      ))}

      <SectionHeader title="Age Group Distribution" icon="account-group" color="#2196F3" />
      <HorizontalBarChart
        data={AGE_GROUPS.map(group => ({
          label: group.ageRange,
          value: group.percentage,
          color: ageColor(group.percentage),
        }))}
        height={160}
        barColor="#2196F3"
      />
      {AGE_GROUPS.map(group => (
        <View key={group.ageRange} style={styles.ageDetailRow}>
          <Text style={styles.ageDetailRange}>{group.ageRange}</Text>
          <Text style={styles.ageDetailLabel}>{group.label} · {group.expectation}</Text>
          <Text style={[styles.ageDetailFreq, { color: freqColor(group.frequency) }]}>{group.frequency}</Text>
        </View>
      ))}

      <SectionHeader title="Phone Usage (Vancouver)" icon="cellphone" color="#9C27B0" />
      <DonutChart
        data={PHONE_USAGE.map(p => ({
          label: p.device,
          value: p.percentage,
          color: p.color,
        }))}
        size={220}
      />

      <SectionHeader title="Social Media Priority" icon="share-variant" color="#FF9800" />
      {SOCIAL_PLATFORMS.map((p, i) => (
        <View key={p.platform} style={styles.platformRow}>
          <View style={[styles.platformRank, { backgroundColor: platformColor(i) }]}>
            <Text style={styles.platformRankText}>#{p.priority}</Text>
          </View>
          <View style={styles.platformInfo}>
            <Text style={styles.platformName}>{p.platform}</Text>
            <Text style={styles.platformAudience}>{p.primaryAudience}</Text>
            <Text style={styles.platformStrategy}>{p.contentStrategy}</Text>
          </View>
          <View style={styles.platformPctWrap}>
            <Text style={[styles.platformPct, { color: platformColor(i) }]}>{p.percentage}%</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function PersonasTab() {
  return (
    <View>
      <SectionHeader title="Customer Personas" icon="card-account-details" color="#2196F3" />
      <Text style={styles.intro}>
        Three representative customer profiles for this Vietnamese restaurant in Vancouver.
        Tap a card to expand full profile details.
      </Text>
      {PERSONAS.map(persona => (
        <PersonaCard key={persona.id} persona={persona} />
      ))}

      <SectionHeader title="Behavioral Flow (Decision-Making)" icon="chart-timeline-variant" color="#E8472A" />
      <View style={styles.flowChart}>
        {[
          { label: 'Customer Arrives', icon: 'account-arrow-right', color: '#9E9E9E' },
          { label: 'What is their intent?', icon: 'help-circle', color: '#FF9800', isDecision: true },
          { label: 'Quick meal / budget → Student or Pro combo', icon: 'food', color: '#2196F3' },
          { label: 'Family / dine-in → Kids eat free + share dishes', icon: 'home-heart', color: '#4CAF50' },
          { label: 'Convenience → Delivery + loyalty points', icon: 'truck-delivery', color: '#9C27B0' },
          { label: 'Loyalty Tier Check → Bronze / Silver / Gold / Platinum', icon: 'star-circle', color: '#FFD700' },
        ].map((node, i) => (
          <View key={i} style={styles.flowNode}>
            {i > 0 && <View style={styles.flowArrow} />}
            <View style={[
              styles.flowBox,
              node.isDecision ? styles.flowDecision : null,
              { borderColor: node.color + '66' }
            ]}>
              <MaterialCommunityIcons name={node.icon as any} size={18} color={node.color} />
              <Text style={styles.flowLabel}>{node.label}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

function EthnicityTab() {
  return (
    <View>
      <SectionHeader title="Ethnicity & Cuisine Types" icon="earth" color="#4CAF50" />
      {ETHNIC_GROUPS.map(group => (
        <View key={group.name} style={styles.ethnicCard}>
          <Text style={styles.ethnicName}>{group.name}</Text>
          <View style={styles.proteinRow}>
            <Text style={styles.proteinLabel}>Protein base: </Text>
            <Text style={styles.proteinValue}>{group.proteinBase.join(', ')}</Text>
          </View>
          {group.restrictions.length > 0 && (
            <View style={styles.restrictionRow}>
              <MaterialCommunityIcons name="alert-circle-outline" size={14} color="#FF9800" />
              <Text style={styles.restrictionText}>{group.restrictions.join('; ')}</Text>
            </View>
          )}
          <Text style={styles.ethnicNotes}>{group.notes}</Text>
        </View>
      ))}

      <SectionHeader title="Religion & Dietary Rules" icon="hands-pray" color="#9C27B0" />
      {RELIGION_RULES.map(rule => (
        <View key={rule.religion} style={styles.religionCard}>
          <Text style={styles.religionName}>{rule.religion}</Text>
          <View style={styles.restrictionList}>
            {rule.restrictions.map((r, i) => (
              <Text key={i} style={styles.religionRestriction}>• {r}</Text>
            ))}
          </View>
          <View style={styles.restaurantAction}>
            <MaterialCommunityIcons name="storefront" size={14} color="#E8472A" />
            <Text style={styles.restaurantActionText}>{rule.restaurantAction}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function LifestyleTab() {
  return (
    <View>
      <SectionHeader title="Lifestyle Segments & Diet Needs" icon="run-fast" color="#FF9800" />
      <Text style={styles.intro}>
        Understanding how customers spend their free time allows us to match menu recommendations to their diet goals.
      </Text>
      {LIFESTYLE_SEGMENTS.map(seg => (
        <View key={seg.id} style={styles.lifestyleCard}>
          <View style={styles.lifestyleHeader}>
            <Text style={styles.lifestyleIcon}>{seg.icon}</Text>
            <View style={styles.lifestyleInfo}>
              <Text style={styles.lifestyleLabel}>{seg.label}</Text>
              <View style={[styles.intensityBadge, { backgroundColor: intensityColor(seg.intensity) }]}>
                <Text style={styles.intensityText}>{seg.intensity} Intensity</Text>
              </View>
            </View>
          </View>
          <Text style={styles.dietNeeds}>{seg.dietNeeds}</Text>
          <Text style={styles.dishesLabel}>Recommended dishes:</Text>
          {seg.recommendedDishes.map((dish, i) => (
            <Text key={i} style={styles.dishItem}>• {dish}</Text>
          ))}
        </View>
      ))}
    </View>
  );
}

function SectionHeader({ title, icon, color }: { title: string; icon: string; color: string }) {
  return (
    <View style={[styles.sectionHeader, { borderLeftColor: color }]}>
      <MaterialCommunityIcons name={icon as any} size={18} color={color} />
      <Text style={[styles.sectionTitle, { color }]}>{title}</Text>
    </View>
  );
}

const ageColor = (pct: number) =>
  pct >= 40 ? '#E8472A' : pct >= 25 ? '#FF9800' : pct >= 15 ? '#2196F3' : '#9E9E9E';

const freqColor = (f: string) =>
  f === 'High' ? '#4CAF50' : f === 'Medium' ? '#FF9800' : '#9E9E9E';

const platformColor = (i: number) =>
  ['#E1306C', '#000000', '#1877F2', '#1DA1F2'][i] ?? '#9E9E9E';

const intensityColor = (level: string) =>
  level === 'High' ? '#F44336' : level === 'Medium' ? '#FF9800' : '#4CAF50';

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#12122A' },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  tab: {
    flex: 1,
    paddingVertical: 14,
    alignItems: 'center',
    borderBottomColor: 'transparent',
    borderBottomWidth: 3,
  },
  tabText: { color: '#9E9E9E', fontSize: 12, fontWeight: '600' },
  container: { flex: 1, backgroundColor: '#12122A', paddingHorizontal: 16 },
  intro: { color: '#9E9E9E', fontSize: 13, lineHeight: 18, marginBottom: 14, marginTop: 8 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 3,
    paddingLeft: 10,
    marginTop: 20,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5, marginLeft: 8 },
  areaCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  areaName: { color: '#FFFFFF', fontSize: 15, fontWeight: '700', marginBottom: 4 },
  areaDesc: { color: '#AAAAAA', fontSize: 13, lineHeight: 18, marginBottom: 8 },
  tagRow: { flexDirection: 'row', marginBottom: 6 },
  tag: { backgroundColor: '#E8472A22', borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2 },
  tagText: { color: '#E8472A', fontSize: 11, fontWeight: '700' },
  areaOpportunity: { color: '#FF9800', fontSize: 12, lineHeight: 16 },
  ageDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 4,
  },
  ageDetailRange: { color: '#FFFFFF', fontSize: 12, fontWeight: '700', width: 72 },
  ageDetailLabel: { color: '#9E9E9E', fontSize: 11, flex: 1 },
  ageDetailFreq: { fontSize: 11, fontWeight: '700' },
  platformRow: {
    flexDirection: 'row',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    alignItems: 'flex-start',
  },
  platformRank: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  platformRankText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  platformInfo: { flex: 1 },
  platformName: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  platformAudience: { color: '#9E9E9E', fontSize: 12, marginVertical: 2 },
  platformStrategy: { color: '#AAAAAA', fontSize: 12, lineHeight: 16 },
  platformPctWrap: { justifyContent: 'center' },
  platformPct: { fontSize: 18, fontWeight: '800' },
  flowChart: { marginBottom: 16 },
  flowNode: { alignItems: 'center' },
  flowArrow: { width: 2, height: 20, backgroundColor: '#E8472A44' },
  flowBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 12,
    width: '100%',
    borderWidth: 1,
    marginBottom: 0,
    gap: 10,
  },
  flowDecision: { backgroundColor: '#2D1A08', borderStyle: 'dashed' },
  flowLabel: { color: '#CCCCCC', fontSize: 13, flex: 1, lineHeight: 18 },
  ethnicCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  ethnicName: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginBottom: 6 },
  proteinRow: { flexDirection: 'row', marginBottom: 4 },
  proteinLabel: { color: '#9E9E9E', fontSize: 13 },
  proteinValue: { color: '#CCCCCC', fontSize: 13, fontWeight: '500' },
  restrictionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  restrictionText: { color: '#FF9800', fontSize: 12, marginLeft: 6, flex: 1 },
  ethnicNotes: { color: '#9E9E9E', fontSize: 12, lineHeight: 16, marginTop: 4 },
  religionCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  religionName: { color: '#9C27B0', fontSize: 14, fontWeight: '700', marginBottom: 6 },
  restrictionList: { marginBottom: 8 },
  religionRestriction: { color: '#CCCCCC', fontSize: 13, lineHeight: 20 },
  restaurantAction: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#E8472A11',
    borderRadius: 6,
    padding: 8,
    gap: 6,
  },
  restaurantActionText: { color: '#CCCCCC', fontSize: 12, flex: 1, lineHeight: 16 },
  lifestyleCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  lifestyleHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  lifestyleIcon: { fontSize: 32, marginRight: 12 },
  lifestyleInfo: { flex: 1 },
  lifestyleLabel: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  intensityBadge: { alignSelf: 'flex-start', borderRadius: 4, paddingHorizontal: 8, paddingVertical: 2, marginTop: 4 },
  intensityText: { color: '#FFFFFF', fontSize: 10, fontWeight: '700' },
  dietNeeds: { color: '#AAAAAA', fontSize: 13, lineHeight: 18, marginBottom: 10 },
  dishesLabel: { color: '#FF9800', fontSize: 12, fontWeight: '700', marginBottom: 4 },
  dishItem: { color: '#CCCCCC', fontSize: 13, lineHeight: 20 },
  bottomPad: { height: 30 },
});
