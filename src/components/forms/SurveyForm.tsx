import React, { useEffect, useMemo, useState } from 'react';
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
import type { SurveyQuestion } from '../../types';
import { SURVEY_SECTIONS } from '../../data/survey';
import ChipSelector from './ChipSelector';
import FormField from './FormField';
import ListEditor from './ListEditor';

interface SurveyFormProps {
  visible: boolean;
  onClose: () => void;
  onSave: (question: SurveyQuestion) => void;
  editQuestion?: SurveyQuestion | null;
}

interface SurveyFormState {
  section: number;
  type: SurveyQuestion['type'];
  question: string;
  options: string[];
}

const defaultState = (): SurveyFormState => ({
  section: 1,
  type: 'single',
  question: '',
  options: [],
});

export default function SurveyForm({
  visible,
  onClose,
  onSave,
  editQuestion = null,
}: SurveyFormProps) {
  const [form, setForm] = useState<SurveyFormState>(defaultState());

  useEffect(() => {
    if (!visible) {
      return;
    }
    if (editQuestion) {
      setForm({
        section: editQuestion.section,
        type: editQuestion.type,
        question: editQuestion.question,
        options: [...(editQuestion.options ?? [])],
      });
    } else {
      setForm(defaultState());
    }
  }, [editQuestion, visible]);

  const sectionItems = useMemo(
    () =>
      SURVEY_SECTIONS.map(section => ({
        id: String(section.id),
        label: section.title,
      })),
    []
  );

  const submit = () => {
    if (!form.question.trim()) {
      Alert.alert('Required', 'Please enter a question.');
      return;
    }
    if (form.type !== 'open' && form.options.length < 2) {
      Alert.alert('Required', 'Please provide at least two options.');
      return;
    }

    const section = SURVEY_SECTIONS.find(item => item.id === form.section) ?? SURVEY_SECTIONS[0];
    onSave({
      id: editQuestion?.id ?? `custom_q_${Date.now()}`,
      section: form.section,
      sectionTitle: section.title,
      question: form.question.trim(),
      type: form.type,
      options: form.type === 'open' ? undefined : form.options,
    });
    onClose();
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.content}>
          <View style={styles.header}>
            <Text style={styles.title}>{editQuestion ? 'Edit Question' : 'Create Survey Question'}</Text>
            <TouchableOpacity onPress={onClose}>
              <MaterialCommunityIcons name="close" size={22} color="#9E9E9E" />
            </TouchableOpacity>
          </View>

          <FormField label="Question" required>
            <TextInput
              style={[styles.input, styles.inputMulti]}
              value={form.question}
              onChangeText={question => setForm(prev => ({ ...prev, question }))}
              placeholder="Type your question here..."
              placeholderTextColor="#555"
              multiline
            />
          </FormField>

          <FormField label="Section" required>
            <ChipSelector
              items={sectionItems}
              selected={String(form.section)}
              onSelect={value => setForm(prev => ({ ...prev, section: Number(value) }))}
            />
          </FormField>

          <FormField label="Question Type" required>
            <ChipSelector
              items={[
                { id: 'single', label: 'Single Choice' },
                { id: 'multiple', label: 'Multi-select' },
                { id: 'open', label: 'Open-ended' },
              ]}
              selected={form.type}
              onSelect={value => setForm(prev => ({ ...prev, type: value as SurveyQuestion['type'] }))}
            />
          </FormField>

          {form.type !== 'open' ? (
            <FormField label="Options" required>
              <ListEditor
                items={form.options}
                onAdd={option => setForm(prev => ({ ...prev, options: [...prev.options, option] }))}
                onRemove={index =>
                  setForm(prev => ({
                    ...prev,
                    options: prev.options.filter((_, i) => i !== index),
                  }))
                }
                placeholder="Add an option..."
                icon="format-list-bulleted"
              />
            </FormField>
          ) : null}

          <TouchableOpacity style={styles.submitBtn} onPress={submit}>
            <Text style={styles.submitText}>{editQuestion ? 'Update Question' : 'Save Question'}</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#000000BB',
    justifyContent: 'flex-end',
  },
  content: {
    backgroundColor: '#1A1A2E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '90%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
  },
  input: {
    backgroundColor: '#12122A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
    color: '#FFFFFF',
    padding: 12,
    fontSize: 14,
  },
  inputMulti: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#E8472A',
    borderRadius: 10,
    padding: 14,
    marginTop: 20,
    alignItems: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 15,
  },
});
