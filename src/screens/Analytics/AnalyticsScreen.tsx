/**
 * Analytics & Reports screen: segment performance, campaign ROI indicators,
 * social media platform breakdown, and order frequency by segment.
 * Uses pre-seeded demo data visualized as styled bar/list charts.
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
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';
import { SOCIAL_PLATFORMS } from '../../data/demographics';
import { DonutChart, HorizontalBarChart, VerticalBarChart } from '../../components/charts';

const TABS = ['Segments', 'Campaigns', 'Social', 'Orders'];

const SEGMENT_PERFORMANCE = [
  { segment: 'Young Adult (25–40)', visits: 45, revenue: 52, retention: 78, color: '#E8472A' },
  { segment: 'Youth / Students (16–24)', visits: 30, revenue: 22, retention: 61, color: '#2196F3' },
  { segment: 'Adult / Family (41–60)', visits: 20, revenue: 22, retention: 85, color: '#4CAF50' },
  { segment: 'Senior (60+)', visits: 5, revenue: 4, retention: 90, color: '#9C27B0' },
];

const ORDER_FREQUENCY = [
  { type: 'Delivery / Takeout', pct: 52, icon: 'truck-delivery', color: '#2196F3' },
  { type: 'Dine-In', pct: 35, icon: 'silverware-fork-knife', color: '#4CAF50' },
  { type: 'Pickup', pct: 13, icon: 'walk', color: '#FF9800' },
];

const CAMPAIGN_ROI = [
  { platform: 'Instagram', reach: 1200, clicks: 340, conversions: 68, roi: 'High', color: '#E1306C' },
  { platform: 'TikTok', reach: 3400, clicks: 820, conversions: 94, roi: 'Very High', color: '#333333' },
  { platform: 'Facebook', reach: 680, clicks: 155, conversions: 28, roi: 'Medium', color: '#1877F2' },
  { platform: 'X (Twitter)', reach: 210, clicks: 38, conversions: 8, roi: 'Low', color: '#1DA1F2' },
];

const ROI_COLORS: Record<string, string> = {
  'Very High': '#4CAF50',
  'High': '#8BC34A',
  'Medium': '#FF9800',
  'Low': '#F44336',
};

export default function AnalyticsScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const campaigns = useSelector((state: RootState) => state.campaigns.campaigns);
  const offers = useSelector((state: RootState) => state.offers.offers);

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
        {activeTab === 0 && <SegmentsTab />}
        {activeTab === 1 && <CampaignsTab campaigns={campaigns} offers={offers} />}
        {activeTab === 2 && <SocialTab />}
        {activeTab === 3 && <OrdersTab />}
        <View style={styles.bottomPad} />
      </ScrollView>
    </SafeAreaView>
  );
}

function SegmentsTab() {
  return (
    <View>
      <InfoBanner text="Segment performance based on Vancouver Vietnamese restaurant research data." />

      <SectionHeader title="Visit Share by Segment" icon="account-group" color="#E8472A" />
      <HorizontalBarChart
        data={SEGMENT_PERFORMANCE.map(seg => ({
          label: seg.segment,
          value: seg.visits,
          color: seg.color,
        }))}
        height={180}
        barColor="#E8472A"
      />
      {SEGMENT_PERFORMANCE.map(seg => (
        <View key={seg.segment} style={styles.segmentRow}>
          <View style={styles.segLeft}>
            <Text style={styles.segName}>{seg.segment}</Text>
            <View style={styles.metricRow}>
              <Metric label="Visits" value={`${seg.visits}%`} color={seg.color} />
              <Metric label="Revenue" value={`${seg.revenue}%`} color="#FF9800" />
              <Metric label="Retention" value={`${seg.retention}%`} color="#4CAF50" />
            </View>
          </View>
        </View>
      ))}

      <SectionHeader title="Key Insights" icon="lightbulb-outline" color="#FF9800" />
      {[
        'Young Adults (25–40) drive 45% of visits — prioritize Instagram Reels and weekday combo offers',
        'Seniors (60+) show the highest retention (90%) — loyalty program strengthens this group',
        'Family segment (41–60) has high dine-in frequency — focus on Kids Eat Free promotions',
        'Student segment is large (30%) but lower revenue per visit — target with affordable bundles',
      ].map((insight, i) => (
        <View key={i} style={styles.insightRow}>
          <MaterialCommunityIcons name="chevron-right" size={16} color="#FF9800" />
          <Text style={styles.insightText}>{insight}</Text>
        </View>
      ))}
    </View>
  );
}

function CampaignsTab({ campaigns, offers }: { campaigns: any[]; offers: any[] }) {
  const byPlatform = campaigns.reduce<Record<string, number>>((acc, c) => {
    acc[c.platform] = (acc[c.platform] ?? 0) + 1;
    return acc;
  }, {});

  const byStatus = campaigns.reduce<Record<string, number>>((acc, c) => {
    acc[c.status] = (acc[c.status] ?? 0) + 1;
    return acc;
  }, {});

  const activeOffers = offers.filter(o => o.active).length;

  return (
    <View>
      <InfoBanner text="Live data from your campaigns and offers. Estimated ROI based on platform benchmarks." />

      <SectionHeader title="Campaign Summary" icon="bullhorn" color="#E8472A" />
      <View style={styles.summaryGrid}>
        <SummaryCard label="Total Campaigns" value={String(campaigns.length)} color="#E8472A" icon="bullhorn" />
        <SummaryCard label="Active" value={String(byStatus['active'] ?? 0)} color="#4CAF50" icon="play-circle" />
        <SummaryCard label="Drafts" value={String(byStatus['draft'] ?? 0)} color="#9E9E9E" icon="pencil" />
        <SummaryCard label="Active Offers" value={String(activeOffers)} color="#FF9800" icon="tag" />
      </View>

      <SectionHeader title="Estimated Campaign ROI by Platform" icon="chart-line" color="#2196F3" />
      <VerticalBarChart
        data={CAMPAIGN_ROI.map(row => ({
          label: row.platform.replace(' (Twitter)', ''),
          value: row.conversions,
          color: row.color,
        }))}
        height={190}
        barColor="#2196F3"
      />
      {CAMPAIGN_ROI.map(row => (
        <View key={row.platform} style={styles.roiCard}>
          <View style={[styles.platformDot, { backgroundColor: row.color }]} />
          <View style={styles.roiInfo}>
            <Text style={styles.roiPlatform}>{row.platform}</Text>
            <Text style={styles.roiMeta}>
              Reach: {row.reach.toLocaleString()}  ·  Clicks: {row.clicks}  ·  Conv: {row.conversions}
            </Text>
          </View>
          <View style={[styles.roiBadge, { backgroundColor: ROI_COLORS[row.roi] + '22' }]}>
            <Text style={[styles.roiBadgeText, { color: ROI_COLORS[row.roi] }]}>{row.roi}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function SocialTab() {
  return (
    <View>
      <InfoBanner text="Social media usage distribution among Vancouver cuisine-industry customers. Priority: Instagram → TikTok → Facebook → X" />

      <SectionHeader title="Platform Distribution" icon="share-variant" color="#E1306C" />
      <HorizontalBarChart
        data={SOCIAL_PLATFORMS.map((p, i) => ({
          label: p.platform,
          value: p.percentage,
          color: (['#E1306C', '#333333', '#1877F2', '#1DA1F2'][i] ?? '#9E9E9E'),
        }))}
        height={160}
        barColor="#E1306C"
      />
      {SOCIAL_PLATFORMS.map((p, i) => {
        const colors = ['#E1306C', '#333333', '#1877F2', '#1DA1F2'];
        const color = colors[i] ?? '#9E9E9E';
        return (
          <View key={p.platform} style={styles.socialRow}>
            <View style={[styles.socialRank, { backgroundColor: color }]}>
              <Text style={styles.socialRankText}>#{p.priority}</Text>
            </View>
            <View style={styles.socialInfo}>
              <Text style={styles.socialName}>{p.platform}</Text>
              <Text style={styles.socialAudience}>{p.primaryAudience}</Text>
            </View>
            <Text style={[styles.socialPct, { color }]}>{p.percentage}%</Text>
          </View>
        );
      })}

      <SectionHeader title="Content Strategy" icon="lightbulb-outline" color="#FF9800" />
      {SOCIAL_PLATFORMS.map(p => (
        <View key={p.platform} style={styles.strategyCard}>
          <Text style={styles.strategyPlatform}>{p.platform}</Text>
          <Text style={styles.strategyText}>{p.contentStrategy}</Text>
        </View>
      ))}
    </View>
  );
}

function OrdersTab() {
  return (
    <View>
      <InfoBanner text="Order channel distribution and time-of-day patterns for customer segments." />

      <SectionHeader title="Order Type Distribution" icon="truck-delivery" color="#2196F3" />
      <DonutChart
        data={ORDER_FREQUENCY.map(ord => ({
          label: ord.type,
          value: ord.pct,
          color: ord.color,
        }))}
        size={220}
      />

      <SectionHeader title="Order Frequency by Segment" icon="calendar-clock" color="#9C27B0" />
      {[
        { segment: 'Young Adults', freq: 'High (4–5x/week avg)', color: '#E8472A', note: 'Delivery-heavy; use delivery app partnerships' },
        { segment: 'Students', freq: 'Medium (2–3x/week)', color: '#2196F3', note: 'After-class spikes; evening and lunch peaks' },
        { segment: 'Families', freq: 'High dine-in (Fri–Sun)', color: '#4CAF50', note: 'Weekend density; reservation management needed' },
        { segment: 'Seniors', freq: 'Low (1–2x/week)', color: '#9C27B0', note: 'Weekday quiet hours; highest repeat loyalty' },
      ].map(row => (
        <View key={row.segment} style={styles.freqCard}>
          <View style={[styles.freqDot, { backgroundColor: row.color }]} />
          <View style={styles.freqInfo}>
            <Text style={styles.freqSegment}>{row.segment}</Text>
            <Text style={[styles.freqValue, { color: row.color }]}>{row.freq}</Text>
            <Text style={styles.freqNote}>{row.note}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function SectionHeader({ title, icon, color }: { title: string; icon: string; color: string }) {
  return (
    <View style={[styles.sectionHeader, { borderLeftColor: color }]}>
      <MaterialCommunityIcons name={icon as any} size={16} color={color} />
      <Text style={[styles.sectionTitle, { color }]}>{title}</Text>
    </View>
  );
}

function InfoBanner({ text }: { text: string }) {
  return (
    <View style={styles.banner}>
      <MaterialCommunityIcons name="information-outline" size={15} color="#9E9E9E" />
      <Text style={styles.bannerText}>{text}</Text>
    </View>
  );
}

function Metric({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.metricWrap}>
      <Text style={[styles.metricValue, { color }]}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

function SummaryCard({ label, value, color, icon }: { label: string; value: string; color: string; icon: string }) {
  return (
    <View style={[styles.summaryCard, { borderTopColor: color }]}>
      <MaterialCommunityIcons name={icon as any} size={20} color={color} />
      <Text style={[styles.summaryValue, { color }]}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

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
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderLeftWidth: 3,
    paddingLeft: 10,
    marginTop: 16,
    marginBottom: 10,
    gap: 8,
  },
  sectionTitle: { fontSize: 13, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.5 },
  banner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1E1E35',
    borderRadius: 8,
    padding: 10,
    marginBottom: 8,
    gap: 8,
  },
  bannerText: { color: '#9E9E9E', fontSize: 12, lineHeight: 16, flex: 1 },
  segmentRow: {
    flexDirection: 'row',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  segLeft: { flex: 1 },
  segName: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', marginBottom: 6 },
  metricRow: { flexDirection: 'row', gap: 14 },
  metricWrap: { alignItems: 'center' },
  metricValue: { fontSize: 14, fontWeight: '800' },
  metricLabel: { color: '#9E9E9E', fontSize: 10 },
  insightRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 8, gap: 6 },
  insightText: { color: '#CCCCCC', fontSize: 13, flex: 1, lineHeight: 18 },
  summaryGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 8 },
  summaryCard: {
    width: '47%',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    borderTopWidth: 3,
  },
  summaryValue: { fontSize: 28, fontWeight: '800', marginVertical: 4 },
  summaryLabel: { color: '#9E9E9E', fontSize: 12, textAlign: 'center' },
  roiCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    gap: 12,
  },
  platformDot: { width: 12, height: 12, borderRadius: 6 },
  roiInfo: { flex: 1 },
  roiPlatform: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginBottom: 2 },
  roiMeta: { color: '#9E9E9E', fontSize: 11 },
  roiBadge: { borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 },
  roiBadgeText: { fontSize: 12, fontWeight: '800' },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    gap: 12,
  },
  socialLegendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 10,
    marginTop: 8,
    gap: 10,
  },
  socialRank: { width: 32, height: 32, borderRadius: 8, justifyContent: 'center', alignItems: 'center' },
  socialRankText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
  socialInfo: { flex: 1 },
  socialName: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginBottom: 2 },
  socialAudience: { color: '#9E9E9E', fontSize: 11, marginBottom: 4 },
  socialPct: { fontSize: 16, fontWeight: '800', width: 40, textAlign: 'right' },
  strategyCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  strategyPlatform: { color: '#FFFFFF', fontSize: 13, fontWeight: '700', marginBottom: 4 },
  strategyText: { color: '#AAAAAA', fontSize: 12, lineHeight: 16 },
  freqCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    gap: 12,
  },
  freqDot: { width: 10, height: 10, borderRadius: 5, marginTop: 4 },
  freqInfo: { flex: 1 },
  freqSegment: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  freqValue: { fontSize: 13, fontWeight: '600', marginVertical: 3 },
  freqNote: { color: '#9E9E9E', fontSize: 12, lineHeight: 16 },
  bottomPad: { height: 30 },
});
