import React, { useMemo, useState } from 'react';
import {
  Alert,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Campaign, ContentType, SocialPlatform } from '../../types';
import { SEGMENT_META } from '../../data/offerSuggestions';
import ChipSelector, { type ChipSelectorItem } from './ChipSelector';
import FormField from './FormField';

interface CampaignFormProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (campaign: Campaign) => void;
}

const PLATFORM_CONFIG: Record<SocialPlatform, { label: string; icon: string; color: string; priority: number }> = {
  instagram: { label: 'Instagram', icon: 'instagram', color: '#E1306C', priority: 1 },
  tiktok: { label: 'TikTok', icon: 'music-note', color: '#000000', priority: 2 },
  facebook: { label: 'Facebook', icon: 'facebook', color: '#1877F2', priority: 3 },
  x: { label: 'X (Twitter)', icon: 'twitter', color: '#1DA1F2', priority: 4 },
};

const CONTENT_TYPES: { id: ContentType; label: string; icon: string }[] = [
  { id: 'post', label: 'Post', icon: 'image' },
  { id: 'story', label: 'Story', icon: 'circle-slice-8' },
  { id: 'reel', label: 'Reel', icon: 'filmstrip' },
  { id: 'short_video', label: 'Short Video', icon: 'video' },
];

const INITIAL_FORM = {
  name: '',
  platform: 'instagram' as SocialPlatform,
  contentType: 'post' as ContentType,
  targetSegment: 'young_professional',
  notes: '',
};

export default function CampaignForm({ visible, onClose, onSubmit }: CampaignFormProps) {
  const [form, setForm] = useState(INITIAL_FORM);

  const platformItems = useMemo<ChipSelectorItem[]>(
    () =>
      (Object.entries(PLATFORM_CONFIG) as [SocialPlatform, (typeof PLATFORM_CONFIG)['instagram']][]).map(
        ([id, cfg]) => ({
          id,
          label: `#${cfg.priority} ${cfg.label}`,
          color: cfg.color,
          icon: cfg.icon,
        })
      ),
    []
  );

  const contentItems = useMemo<ChipSelectorItem[]>(
    () => CONTENT_TYPES.map(ct => ({ id: ct.id, label: ct.label, icon: ct.icon })),
    []
  );

  const segmentItems = useMemo<ChipSelectorItem[]>(
    () => SEGMENT_META.map(seg => ({ id: seg.id, label: seg.label, icon: seg.icon, color: seg.color })),
    []
  );

  const handleSubmit = () => {
    if (!form.name.trim()) {
      Alert.alert('Required', 'Please enter a campaign name.');
      return;
    }

    onSubmit({
      id: `c${Date.now()}`,
      name: form.name.trim(),
      platform: form.platform,
      contentType: form.contentType,
      targetSegment: form.targetSegment,
      status: 'draft',
      createdAt: new Date().toISOString(),
      notes: form.notes.trim(),
    });
    setForm(INITIAL_FORM);
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>New Campaign</Text>
            <TouchableOpacity onPress={onClose}>
              <MaterialCommunityIcons name="close" size={24} color="#9E9E9E" />
            </TouchableOpacity>
          </View>

          <FormField label="Campaign Name" required>
            <TextInput
              style={styles.input}
              value={form.name}
              onChangeText={name => setForm(prev => ({ ...prev, name }))}
              placeholder="e.g. Cherry Blossom Spring Launch"
              placeholderTextColor="#555"
              maxLength={60}
            />
          </FormField>

          <FormField label="Platform (Priority: IG → TT → FB → X)" required>
            <ChipSelector
              items={platformItems}
              selected={form.platform}
              onSelect={value => setForm(prev => ({ ...prev, platform: value as SocialPlatform }))}
            />
          </FormField>

          <FormField label="Content Type" required>
            <ChipSelector
              items={contentItems}
              selected={form.contentType}
              onSelect={value => setForm(prev => ({ ...prev, contentType: value as ContentType }))}
            />
          </FormField>

          <FormField label="Target Segment" required>
            <ChipSelector
              items={segmentItems}
              selected={form.targetSegment}
              onSelect={value => setForm(prev => ({ ...prev, targetSegment: value as string }))}
            />
          </FormField>

          <FormField label="Notes">
            <TextInput
              style={[styles.input, styles.inputMultiline]}
              value={form.notes}
              onChangeText={notes => setForm(prev => ({ ...prev, notes }))}
              placeholder="Campaign goals, content ideas..."
              placeholderTextColor="#555"
              multiline
              numberOfLines={3}
            />
          </FormField>

          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitText}>Create Campaign</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000BB',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1A1A2E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '92%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  input: {
    backgroundColor: '#12122A',
    borderRadius: 8,
    padding: 12,
    color: '#FFFFFF',
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#2D2D44',
  },
  inputMultiline: {
    height: 80,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#E8472A',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
