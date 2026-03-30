import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { Offer } from '../../types';
import OfferCard from '../cards/OfferCard';
import { ALL_DIETARY_TAGS, OFFER_SUGGESTIONS, SEGMENT_META, getSegmentMeta } from '../../data/offerSuggestions';
import ChipSelector, { type ChipSelectorItem } from './ChipSelector';
import FormField from './FormField';
import ListEditor from './ListEditor';

interface OfferFormProps {
  visible: boolean;
  onClose: () => void;
  onSave: (offer: Offer) => void;
  editOffer?: Offer | null;
}

interface BuilderForm {
  targetSegment: string;
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed' | 'freeItem';
  discountValue: string;
  validDays: string[];
  timeStart: string;
  timeEnd: string;
  conditions: string[];
  dietaryTags: string[];
  recommendedDishes: string[];
}

const defaultForm = (): BuilderForm => ({
  targetSegment: '',
  title: '',
  description: '',
  discountType: 'percentage',
  discountValue: '',
  validDays: [],
  timeStart: '08:00',
  timeEnd: '21:00',
  conditions: [],
  dietaryTags: [],
  recommendedDishes: [],
});

const DAY_ITEMS: ChipSelectorItem[] = [
  { id: 'Monday', label: 'Mon' },
  { id: 'Tuesday', label: 'Tue' },
  { id: 'Wednesday', label: 'Wed' },
  { id: 'Thursday', label: 'Thu' },
  { id: 'Friday', label: 'Fri' },
  { id: 'Saturday', label: 'Sat' },
  { id: 'Sunday', label: 'Sun' },
];

export default function OfferForm({ visible, onClose, onSave, editOffer = null }: OfferFormProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<BuilderForm>(defaultForm());

  useEffect(() => {
    if (!visible) {
      return;
    }
    if (editOffer) {
      setForm({
        targetSegment: editOffer.targetSegment,
        title: editOffer.title,
        description: editOffer.description,
        discountType: editOffer.discountType,
        discountValue: String(editOffer.discountValue),
        validDays: editOffer.validDays,
        timeStart: editOffer.timeStart ?? '08:00',
        timeEnd: editOffer.timeEnd ?? '21:00',
        conditions: [...editOffer.conditions],
        dietaryTags: [...(editOffer.dietaryTags ?? [])],
        recommendedDishes: [...(editOffer.recommendedDishes ?? [])],
      });
    } else {
      setForm(defaultForm());
    }
    setStep(1);
  }, [editOffer, visible]);

  const segmentItems = useMemo<ChipSelectorItem[]>(
    () => SEGMENT_META.map(seg => ({ id: seg.id, label: seg.label, icon: seg.icon, color: seg.color })),
    []
  );

  const dietaryItems = useMemo<ChipSelectorItem[]>(
    () => ALL_DIETARY_TAGS.map(tag => ({ id: tag, label: tag })),
    []
  );

  const canAdvance = (currentStep: number): boolean => {
    if (currentStep === 1) return !!form.targetSegment;
    if (currentStep === 2) return !!form.title.trim() && !!form.discountValue.trim();
    if (currentStep === 3) return form.validDays.length > 0;
    return true;
  };

  const applySuggestion = () => {
    const suggestion = OFFER_SUGGESTIONS[form.targetSegment];
    if (!suggestion) {
      return;
    }
    setForm(prev => ({
      ...prev,
      title: suggestion.title,
      description: suggestion.description,
      discountType: suggestion.discountType,
      discountValue: String(suggestion.discountValue),
      validDays: suggestion.validDays,
      timeStart: suggestion.timeStart,
      timeEnd: suggestion.timeEnd,
      conditions: [...suggestion.conditions],
      dietaryTags: [...suggestion.dietaryTags],
      recommendedDishes: [...suggestion.recommendedDishes],
    }));
  };

  const save = () => {
    if (!form.title.trim() || !form.discountValue.trim() || form.validDays.length === 0) {
      Alert.alert('Required', 'Please complete all required fields before saving.');
      return;
    }
    if (form.discountType !== 'freeItem' && Number.isNaN(Number(form.discountValue))) {
      Alert.alert('Invalid', 'Discount value must be numeric for percentage/fixed discounts.');
      return;
    }

    const discountValue: number | string =
      form.discountType === 'freeItem' ? form.discountValue.trim() : Number(form.discountValue);

    onSave({
      id: editOffer ? editOffer.id : `o${Date.now()}`,
      title: form.title.trim(),
      description: form.description.trim(),
      targetSegment: form.targetSegment,
      discountType: form.discountType,
      discountValue,
      conditions: form.conditions,
      validDays: form.validDays,
      timeStart: form.timeStart,
      timeEnd: form.timeEnd,
      dietaryTags: form.dietaryTags,
      recommendedDishes: form.recommendedDishes,
      active: editOffer ? editOffer.active : true,
    });
    onClose();
  };

  const seg = getSegmentMeta(form.targetSegment || SEGMENT_META[0].id);
  const stepLabels = ['Segment', 'Details', 'Schedule', 'Dietary', 'Preview'];

  const previewOffer: Offer = {
    id: 'preview',
    title: form.title || 'Untitled Offer',
    description: form.description,
    targetSegment: form.targetSegment || SEGMENT_META[0].id,
    discountType: form.discountType,
    discountValue: form.discountType === 'freeItem' ? form.discountValue : Number(form.discountValue) || 0,
    conditions: form.conditions,
    validDays: form.validDays,
    timeStart: form.timeStart,
    timeEnd: form.timeEnd,
    dietaryTags: form.dietaryTags,
    recommendedDishes: form.recommendedDishes,
    active: true,
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <KeyboardAvoidingView
        style={styles.modalOverlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.modalContent}>
          <View style={styles.header}>
            <View>
              <Text style={styles.title}>{editOffer ? 'Edit Offer' : 'New Custom Offer'}</Text>
              <Text style={styles.subtitle}>
                Step {step} of 5 - {stepLabels[step - 1]}
              </Text>
            </View>
            <TouchableOpacity onPress={onClose}>
              <MaterialCommunityIcons name="close-circle" size={26} color="#9E9E9E" />
            </TouchableOpacity>
          </View>

          <View style={styles.progress}>
            {Array.from({ length: 5 }).map((_, i) => (
              <View key={i} style={[styles.progressSegment, i < step && styles.progressSegmentActive]} />
            ))}
          </View>

          <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
            {step === 1 && (
              <View>
                <Text style={styles.stepTitle}>Who is this offer for?</Text>
                <FormField label="Segment" required>
                  <ChipSelector
                    items={segmentItems}
                    selected={form.targetSegment}
                    onSelect={value => setForm(prev => ({ ...prev, targetSegment: value as string }))}
                  />
                </FormField>
              </View>
            )}

            {step === 2 && (
              <View>
                <Text style={styles.stepTitle}>Offer Details</Text>
                {OFFER_SUGGESTIONS[form.targetSegment] ? (
                  <TouchableOpacity
                    style={[styles.suggestionBanner, { borderColor: seg.color }]}
                    onPress={applySuggestion}
                  >
                    <MaterialCommunityIcons name="lightbulb-on" size={16} color={seg.color} />
                    <Text style={styles.suggestionText}>Use smart suggestion for {seg.label}</Text>
                  </TouchableOpacity>
                ) : null}

                <FormField label="Offer Title" required>
                  <TextInput
                    style={styles.input}
                    value={form.title}
                    onChangeText={title => setForm(prev => ({ ...prev, title }))}
                    placeholder="e.g. Student Discount"
                    placeholderTextColor="#555"
                  />
                </FormField>

                <FormField label="Description" required>
                  <TextInput
                    style={[styles.input, styles.inputMulti]}
                    value={form.description}
                    onChangeText={description => setForm(prev => ({ ...prev, description }))}
                    placeholder="Describe the offer..."
                    placeholderTextColor="#555"
                    multiline
                  />
                </FormField>

                <FormField label="Discount Type" required>
                  <ChipSelector
                    items={[
                      { id: 'percentage', label: '% Off' },
                      { id: 'fixed', label: '$ Off' },
                      { id: 'freeItem', label: 'Free Item' },
                    ]}
                    selected={form.discountType}
                    onSelect={value =>
                      setForm(prev => ({
                        ...prev,
                        discountType: value as BuilderForm['discountType'],
                      }))
                    }
                  />
                </FormField>

                <FormField label={form.discountType === 'freeItem' ? 'Item Name' : 'Discount Value'} required>
                  <TextInput
                    style={styles.input}
                    value={form.discountValue}
                    onChangeText={discountValue => setForm(prev => ({ ...prev, discountValue }))}
                    placeholder={form.discountType === 'freeItem' ? 'e.g. Kids meal' : 'e.g. 10'}
                    placeholderTextColor="#555"
                    keyboardType={form.discountType === 'freeItem' ? 'default' : 'numeric'}
                  />
                </FormField>

                <FormField label="Conditions">
                  <ListEditor
                    items={form.conditions}
                    onAdd={value => setForm(prev => ({ ...prev, conditions: [...prev.conditions, value] }))}
                    onRemove={index =>
                      setForm(prev => ({
                        ...prev,
                        conditions: prev.conditions.filter((_, i) => i !== index),
                      }))
                    }
                    placeholder="Add a condition..."
                    icon="check-circle-outline"
                  />
                </FormField>
              </View>
            )}

            {step === 3 && (
              <View>
                <Text style={styles.stepTitle}>Schedule</Text>
                <FormField label="Valid Days" required>
                  <ChipSelector
                    items={DAY_ITEMS}
                    selected={form.validDays}
                    onSelect={value => setForm(prev => ({ ...prev, validDays: value as string[] }))}
                    multiSelect
                  />
                </FormField>

                <View style={styles.shortcutRow}>
                  <TouchableOpacity
                    style={styles.shortcut}
                    onPress={() =>
                      setForm(prev => ({
                        ...prev,
                        validDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                      }))
                    }
                  >
                    <Text style={styles.shortcutText}>Weekdays</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.shortcut}
                    onPress={() =>
                      setForm(prev => ({
                        ...prev,
                        validDays: ['Friday', 'Saturday', 'Sunday'],
                      }))
                    }
                  >
                    <Text style={styles.shortcutText}>Weekend</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={styles.shortcut}
                    onPress={() =>
                      setForm(prev => ({
                        ...prev,
                        validDays: DAY_ITEMS.map(day => day.id),
                      }))
                    }
                  >
                    <Text style={styles.shortcutText}>All Days</Text>
                  </TouchableOpacity>
                </View>

                <FormField label="Time Window">
                  <View style={styles.timeRow}>
                    <TextInput
                      style={[styles.input, styles.timeInput]}
                      value={form.timeStart}
                      onChangeText={timeStart => setForm(prev => ({ ...prev, timeStart }))}
                      placeholder="08:00"
                      placeholderTextColor="#555"
                      maxLength={5}
                    />
                    <Text style={styles.timeDash}>to</Text>
                    <TextInput
                      style={[styles.input, styles.timeInput]}
                      value={form.timeEnd}
                      onChangeText={timeEnd => setForm(prev => ({ ...prev, timeEnd }))}
                      placeholder="21:00"
                      placeholderTextColor="#555"
                      maxLength={5}
                    />
                  </View>
                </FormField>
              </View>
            )}

            {step === 4 && (
              <View>
                <Text style={styles.stepTitle}>Dietary Tags & Dishes</Text>
                <FormField label="Dietary Tags">
                  <ChipSelector
                    items={dietaryItems}
                    selected={form.dietaryTags}
                    onSelect={value => setForm(prev => ({ ...prev, dietaryTags: value as string[] }))}
                    multiSelect
                  />
                </FormField>
                <FormField label="Recommended Dishes">
                  <ListEditor
                    items={form.recommendedDishes}
                    onAdd={value =>
                      setForm(prev => ({ ...prev, recommendedDishes: [...prev.recommendedDishes, value] }))
                    }
                    onRemove={index =>
                      setForm(prev => ({
                        ...prev,
                        recommendedDishes: prev.recommendedDishes.filter((_, i) => i !== index),
                      }))
                    }
                    placeholder="Add a dish name..."
                    icon="food"
                  />
                </FormField>
              </View>
            )}

            {step === 5 && (
              <View>
                <Text style={styles.stepTitle}>Preview</Text>
                <OfferCard offer={previewOffer} />
              </View>
            )}

            <View style={styles.navRow}>
              {step > 1 ? (
                <TouchableOpacity style={styles.backBtn} onPress={() => setStep(prev => prev - 1)}>
                  <Text style={styles.backBtnText}>Back</Text>
                </TouchableOpacity>
              ) : (
                <View />
              )}
              {step < 5 ? (
                <TouchableOpacity
                  style={[styles.nextBtn, !canAdvance(step) && styles.nextBtnDisabled]}
                  onPress={() => canAdvance(step) && setStep(prev => prev + 1)}
                  disabled={!canAdvance(step)}
                >
                  <Text style={styles.nextBtnText}>Next</Text>
                </TouchableOpacity>
              ) : (
                <TouchableOpacity style={styles.saveBtn} onPress={save}>
                  <Text style={styles.saveBtnText}>{editOffer ? 'Update Offer' : 'Create Offer'}</Text>
                </TouchableOpacity>
              )}
            </View>
            <View style={{ height: 24 }} />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: '#000000CC',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1A1A2E',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '92%',
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  subtitle: {
    color: '#9E9E9E',
    marginTop: 2,
  },
  progress: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 12,
    marginBottom: 12,
  },
  progressSegment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: '#2D2D44',
  },
  progressSegmentActive: {
    backgroundColor: '#E8472A',
  },
  stepTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  suggestionBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: '#12122A',
    padding: 10,
    gap: 8,
    marginBottom: 4,
  },
  suggestionText: {
    color: '#CCCCCC',
    fontSize: 12,
  },
  input: {
    backgroundColor: '#12122A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
    color: '#FFFFFF',
    fontSize: 14,
    padding: 12,
  },
  inputMulti: {
    minHeight: 76,
    textAlignVertical: 'top',
  },
  shortcutRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  shortcut: {
    flex: 1,
    backgroundColor: '#1E1E35',
    borderRadius: 6,
    alignItems: 'center',
    paddingVertical: 8,
  },
  shortcutText: {
    color: '#9E9E9E',
    fontSize: 11,
    fontWeight: '600',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  timeInput: {
    flex: 1,
  },
  timeDash: {
    color: '#9E9E9E',
  },
  navRow: {
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backBtn: {
    borderRadius: 10,
    backgroundColor: '#1E1E35',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  backBtnText: {
    color: '#9E9E9E',
    fontWeight: '700',
  },
  nextBtn: {
    borderRadius: 10,
    backgroundColor: '#E8472A',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  nextBtnDisabled: {
    backgroundColor: '#3A1A1A',
  },
  nextBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  saveBtn: {
    borderRadius: 10,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
