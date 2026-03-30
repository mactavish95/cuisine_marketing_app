/**
 * Campaign Manager screen: platform selector (IG > TT > FB > X priority),
 * segment targeting, content type, campaign status tracker, and Offer Engine tab.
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
import { useSelector, useDispatch } from 'react-redux';
import { format, parseISO } from 'date-fns';

import { addCampaign, updateCampaignStatus, deleteCampaign } from '../../store/campaignSlice';
import type { RootState } from '../../store';
import type { Campaign, SocialPlatform, CampaignStatus } from '../../types';
import { SEGMENT_META } from '../../data/offerSuggestions';
import { CampaignForm } from '../../components/forms';

const TABS = ['Campaigns', 'Offer Engine', 'Survey'];

const PLATFORM_CONFIG: Record<SocialPlatform, { label: string; icon: string; color: string; priority: number }> = {
  instagram: { label: 'Instagram', icon: 'instagram', color: '#E1306C', priority: 1 },
  tiktok: { label: 'TikTok', icon: 'music-note', color: '#000000', priority: 2 },
  facebook: { label: 'Facebook', icon: 'facebook', color: '#1877F2', priority: 3 },
  x: { label: 'X (Twitter)', icon: 'twitter', color: '#1DA1F2', priority: 4 },
};

const STATUS_COLORS: Record<CampaignStatus, string> = {
  draft: '#9E9E9E',
  active: '#4CAF50',
  paused: '#FF9800',
  completed: '#2196F3',
};

export default function CampaignsScreen({ navigation }: any) {
  const [activeTab, setActiveTab] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const campaigns = useSelector((state: RootState) => state.campaigns.campaigns);
  const dispatch = useDispatch();

  const handleCreateCampaign = (campaign: Campaign) => {
    dispatch(addCampaign(campaign));
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.tabBar}>
        {TABS.map((tab, i) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === i && styles.tabActive]}
            onPress={() => {
              if (tab === 'Survey') {
                navigation.navigate('SurveyManager');
              } else if (tab === 'Offer Engine') {
                navigation.navigate('OfferEngine');
              } else {
                setActiveTab(i);
              }
            }}
          >
            <Text style={[styles.tabText, activeTab === i && styles.tabTextActive]}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {activeTab === 0 && (
          <>
            <View style={styles.headerRow}>
              <Text style={styles.countText}>{campaigns.length} campaigns total</Text>
              <TouchableOpacity style={styles.createBtn} onPress={() => setShowModal(true)}>
                <MaterialCommunityIcons name="plus" size={18} color="#FFFFFF" />
                <Text style={styles.createBtnText}>New</Text>
              </TouchableOpacity>
            </View>

            {(['active', 'draft', 'completed', 'paused'] as CampaignStatus[]).map(status => {
              const filtered = campaigns.filter(c => c.status === status);
              if (filtered.length === 0) return null;
              return (
                <View key={status}>
                  <View style={styles.statusGroup}>
                    <View style={[styles.statusDot, { backgroundColor: STATUS_COLORS[status] }]} />
                    <Text style={[styles.statusGroupLabel, { color: STATUS_COLORS[status] }]}>
                      {status.toUpperCase()} ({filtered.length})
                    </Text>
                  </View>
                  {filtered.map(campaign => (
                    <CampaignCard
                      key={campaign.id}
                      campaign={campaign}
                      onStatusChange={(id, s) => dispatch(updateCampaignStatus({ id, status: s }))}
                      onDelete={id => dispatch(deleteCampaign(id))}
                    />
                  ))}
                </View>
              );
            })}
          </>
        )}

        {activeTab === 1 && (
          <OfferEngineEntry onNavigate={() => navigation.navigate('OfferEngine')} />
        )}

        <View style={styles.bottomPad} />
      </ScrollView>

      <CampaignForm
        visible={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleCreateCampaign}
      />
    </SafeAreaView>
  );
}

function OfferEngineEntry({ onNavigate }: { onNavigate: () => void }) {
  return (
    <View style={styles.offerEntryWrap}>
      <View style={styles.offerEntryHeader}>
        <MaterialCommunityIcons name="tag-multiple" size={32} color="#E8472A" />
        <View style={styles.offerEntryHeaderText}>
          <Text style={styles.offerEntryTitle}>Offer Engine</Text>
          <Text style={styles.offerEntrySub}>Custom offers for all 9 customer segments</Text>
        </View>
      </View>

      <View style={styles.segmentPreviewRow}>
        {SEGMENT_META.map(seg => (
          <View key={seg.id} style={[styles.segPreviewChip, { backgroundColor: seg.color + '22' }]}>
            <MaterialCommunityIcons name={seg.icon as any} size={14} color={seg.color} />
            <Text style={[styles.segPreviewText, { color: seg.color }]}>{seg.label}</Text>
          </View>
        ))}
      </View>

      <View style={styles.offerEntryFeatures}>
        {[
          { icon: 'lightbulb-on', text: 'Smart suggestions per segment' },
          { icon: 'clock-outline', text: 'Time-of-day targeting' },
          { icon: 'food', text: 'Dish recommendations' },
          { icon: 'tag-heart', text: 'Dietary compatibility tags' },
        ].map(f => (
          <View key={f.icon} style={styles.featureRow}>
            <MaterialCommunityIcons name={f.icon as any} size={15} color="#FF9800" />
            <Text style={styles.featureText}>{f.text}</Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.offerEntryBtn} onPress={onNavigate}>
        <MaterialCommunityIcons name="arrow-right-circle" size={20} color="#FFFFFF" />
        <Text style={styles.offerEntryBtnText}>Open Offer Engine</Text>
      </TouchableOpacity>
    </View>
  );
}

function CampaignCard({
  campaign,
  onStatusChange,
  onDelete,
}: {
  campaign: Campaign;
  onStatusChange: (id: string, status: CampaignStatus) => void;
  onDelete: (id: string) => void;
}) {
  const platformCfg = PLATFORM_CONFIG[campaign.platform];
  const statusColor = STATUS_COLORS[campaign.status];
  const nextStatus: Record<CampaignStatus, CampaignStatus> = {
    draft: 'active',
    active: 'completed',
    completed: 'draft',
    paused: 'active',
  };

  return (
    <View style={styles.campaignCard}>
      <View style={styles.campaignHeader}>
        <View style={[styles.platformIcon, { backgroundColor: platformCfg.color + '22' }]}>
          <MaterialCommunityIcons name={platformCfg.icon as any} size={20} color={platformCfg.color} />
        </View>
        <View style={styles.campaignInfo}>
          <Text style={styles.campaignName}>{campaign.name}</Text>
          <Text style={styles.campaignMeta}>
            {platformCfg.label} · {campaign.contentType.replace('_', ' ')} · {campaign.targetSegment.replace('_', ' ')}
          </Text>
        </View>
        <TouchableOpacity onPress={() => onDelete(campaign.id)} style={styles.deleteBtn}>
          <MaterialCommunityIcons name="trash-can-outline" size={18} color="#666" />
        </TouchableOpacity>
      </View>

      {campaign.notes ? (
        <Text style={styles.campaignNotes}>{campaign.notes}</Text>
      ) : null}

      {campaign.scheduledDate && (
        <Text style={styles.scheduledDate}>
          Scheduled: {format(parseISO(campaign.scheduledDate), 'MMM d, yyyy')}
        </Text>
      )}

      <View style={styles.campaignFooter}>
        <View style={[styles.statusBadge, { backgroundColor: statusColor + '22' }]}>
          <View style={[styles.statusDotSm, { backgroundColor: statusColor }]} />
          <Text style={[styles.statusLabel, { color: statusColor }]}>{campaign.status.toUpperCase()}</Text>
        </View>
        <TouchableOpacity
          style={styles.advanceBtn}
          onPress={() => onStatusChange(campaign.id, nextStatus[campaign.status])}
        >
          <Text style={styles.advanceBtnText}>→ {nextStatus[campaign.status]}</Text>
        </TouchableOpacity>
      </View>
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
  tabText: { color: '#9E9E9E', fontSize: 13, fontWeight: '600' },
  tabTextActive: { color: '#E8472A' },
  container: { flex: 1, backgroundColor: '#12122A', paddingHorizontal: 16, paddingTop: 16 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  countText: { color: '#9E9E9E', fontSize: 13 },
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8472A',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 4,
  },
  createBtnText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  statusGroup: { flexDirection: 'row', alignItems: 'center', marginBottom: 8, marginTop: 4 },
  statusDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  statusGroupLabel: { fontSize: 12, fontWeight: '800', letterSpacing: 1 },
  campaignCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
  },
  campaignHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  platformIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 10 },
  campaignInfo: { flex: 1 },
  campaignName: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  campaignMeta: { color: '#9E9E9E', fontSize: 12, marginTop: 2, textTransform: 'capitalize' },
  deleteBtn: { padding: 4 },
  campaignNotes: { color: '#AAAAAA', fontSize: 12, lineHeight: 16, marginBottom: 8 },
  scheduledDate: { color: '#9C27B0', fontSize: 12, marginBottom: 8 },
  campaignFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusBadge: { flexDirection: 'row', alignItems: 'center', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  statusDotSm: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  statusLabel: { fontSize: 11, fontWeight: '700' },
  advanceBtn: { backgroundColor: '#2D2D44', borderRadius: 6, paddingHorizontal: 10, paddingVertical: 4 },
  advanceBtnText: { color: '#CCCCCC', fontSize: 12, fontWeight: '600' },
  offerEntryWrap: { backgroundColor: '#1E1E35', borderRadius: 14, padding: 18, marginBottom: 16 },
  offerEntryHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  offerEntryHeaderText: { flex: 1 },
  offerEntryTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  offerEntrySub: { color: '#9E9E9E', fontSize: 13, marginTop: 3 },
  segmentPreviewRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 16 },
  segPreviewChip: { flexDirection: 'row', alignItems: 'center', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4, gap: 4 },
  segPreviewText: { fontSize: 11, fontWeight: '600' },
  offerEntryFeatures: { marginBottom: 16, gap: 8 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  featureText: { color: '#CCCCCC', fontSize: 13 },
  offerEntryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#E8472A', borderRadius: 10, padding: 14, gap: 8 },
  offerEntryBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
  modalOverlay: { flex: 1, backgroundColor: '#000000BB', justifyContent: 'flex-end' },
  modalContent: {
    backgroundColor: '#1A1A2E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '90%',
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  modalTitle: { color: '#FFFFFF', fontSize: 18, fontWeight: '800' },
  fieldLabel: { color: '#9E9E9E', fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8, marginTop: 14 },
  input: {
    backgroundColor: '#12122A',
    borderRadius: 8,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  inputMultiline: { height: 80, textAlignVertical: 'top' },
  platformGrid: { gap: 8 },
  platformBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#12122A',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#2D2D44',
    gap: 10,
  },
  platformBtnText: { color: '#9E9E9E', fontSize: 13, fontWeight: '600' },
  contentTypeRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  contentTypeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#12122A',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
    gap: 6,
  },
  contentTypeBtnActive: { borderColor: '#E8472A' },
  contentTypeText: { color: '#9E9E9E', fontSize: 12, fontWeight: '600' },
  contentTypeTextActive: { color: '#E8472A' },
  segmentGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  segmentBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#12122A',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
    gap: 6,
  },
  segmentBtnActive: { borderColor: '#E8472A', backgroundColor: '#E8472A22' },
  segmentBtnText: { color: '#9E9E9E', fontSize: 12, fontWeight: '600', textTransform: 'capitalize' },
  segmentBtnTextActive: { color: '#E8472A' },
  submitBtn: { backgroundColor: '#E8472A', borderRadius: 10, padding: 14, alignItems: 'center', marginTop: 20 },
  submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
  bottomPad: { height: 30 },
});
