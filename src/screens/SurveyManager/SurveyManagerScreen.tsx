/**
 * Survey Manager screen: pre-loaded 5-section customer survey display,
 * response tracking (local), and aggregated analytics charts.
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

import { SURVEY_QUESTIONS, SURVEY_SECTIONS } from '../../data/survey';
import { SurveyForm } from '../../components/forms';
import { HorizontalBarChart } from '../../components/charts';
import type { SurveyQuestion } from '../../types';

const SAMPLE_RESPONSES: Record<string, Record<string, number>> = {
  q1_age: { '18–24': 32, '25–34': 41, '35–44': 18, '45–54': 6, '55+': 3 },
  q2_location: { Richmond: 38, Vancouver: 27, Burnaby: 24, Surrey: 8, Other: 3 },
  q5_frequency: { 'A few times a week': 45, 'Once a week': 30, 'A few times a month': 18, Daily: 5, Rarely: 2 },
  q6_cuisine: { Vietnamese: 52, Chinese: 18, Thai: 12, Japanese: 10, 'Western (burgers, pasta)': 6, Other: 2 },
  q10_likelihood_try: { 'Very likely': 58, 'Somewhat likely': 28, Neutral: 10, Unlikely: 3, 'Not interested': 1 },
  q11_dining_type: { 'Casual dine-in': 42, 'Take-out or delivery': 35, 'Café-style (quick bites)': 18, 'Upscale dining': 5 },
  q12_price_range: { '$10–$20': 52, '$20–$30': 28, 'Under $10': 14, 'Over $30': 6 },
};

const SECTION_COLORS = ['#E8472A', '#2196F3', '#4CAF50', '#FF9800', '#9C27B0'];

export default function SurveyManagerScreen() {
  const [view, setView] = useState<'overview' | 'results'>('overview');
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [customQuestions, setCustomQuestions] = useState<SurveyQuestion[]>([]);

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, view === 'overview' && styles.toggleBtnActive]}
          onPress={() => setView('overview')}
        >
          <MaterialCommunityIcons name="clipboard-list-outline" size={16} color={view === 'overview' ? '#E8472A' : '#9E9E9E'} />
          <Text style={[styles.toggleText, view === 'overview' && styles.toggleTextActive]}>Survey Questions</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, view === 'results' && styles.toggleBtnActive]}
          onPress={() => setView('results')}
        >
          <MaterialCommunityIcons name="chart-bar" size={16} color={view === 'results' ? '#E8472A' : '#9E9E9E'} />
          <Text style={[styles.toggleText, view === 'results' && styles.toggleTextActive]}>Sample Results</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {view === 'overview' ? <SurveyOverview customQuestions={customQuestions} /> : <SurveyResults />}
        <View style={styles.bottomPad} />
      </ScrollView>
      <TouchableOpacity style={styles.fab} onPress={() => setShowQuestionForm(true)}>
        <MaterialCommunityIcons name="plus" size={22} color="#FFFFFF" />
      </TouchableOpacity>
      <SurveyForm
        visible={showQuestionForm}
        onClose={() => setShowQuestionForm(false)}
        onSave={question => setCustomQuestions(prev => [...prev, question])}
      />
    </SafeAreaView>
  );
}

function SurveyOverview({ customQuestions }: { customQuestions: SurveyQuestion[] }) {
  const [expandedSection, setExpandedSection] = useState<number | null>(1);

  return (
    <View>
      <View style={styles.headerCard}>
        <MaterialCommunityIcons name="clipboard-check" size={28} color="#E8472A" />
        <View style={styles.headerCardInfo}>
          <Text style={styles.headerCardTitle}>Vietnamese Restaurant Customer Survey</Text>
          <Text style={styles.headerCardSub}>
            {SURVEY_QUESTIONS.length} questions · {SURVEY_SECTIONS.length} sections
          </Text>
        </View>
      </View>

      {SURVEY_SECTIONS.map(section => (
        <View key={section.id}>
          <TouchableOpacity
            style={[styles.sectionHeader, { borderLeftColor: SECTION_COLORS[section.id - 1] }]}
            onPress={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
          >
            <View style={[styles.sectionNum, { backgroundColor: SECTION_COLORS[section.id - 1] }]}>
              <Text style={styles.sectionNumText}>{section.id}</Text>
            </View>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <Text style={styles.sectionCount}>{section.questionCount} Qs</Text>
            <MaterialCommunityIcons
              name={expandedSection === section.id ? 'chevron-up' : 'chevron-down'}
              size={20}
              color="#9E9E9E"
            />
          </TouchableOpacity>

          {expandedSection === section.id && (
            <View style={styles.questionsWrap}>
              {SURVEY_QUESTIONS
                .filter(q => q.section === section.id)
                .map((q, i) => (
                  <View key={q.id} style={styles.questionCard}>
                    <View style={styles.questionNumRow}>
                      <Text style={styles.questionNum}>Q{i + 1}</Text>
                      <View style={[styles.typeBadge, { backgroundColor: q.type === 'multiple' ? '#2196F322' : q.type === 'open' ? '#4CAF5022' : '#FF980022' }]}>
                        <Text style={[styles.typeBadgeText, { color: q.type === 'multiple' ? '#2196F3' : q.type === 'open' ? '#4CAF50' : '#FF9800' }]}>
                          {q.type === 'multiple' ? 'Multi-select' : q.type === 'open' ? 'Open-ended' : 'Single choice'}
                        </Text>
                      </View>
                    </View>
                    <Text style={styles.questionText}>{q.question}</Text>
                    {q.options && (
                      <View style={styles.optionsList}>
                        {q.options.map((opt, oi) => (
                          <Text key={oi} style={styles.optionItem}>○  {opt}</Text>
                        ))}
                      </View>
                    )}
                  </View>
                ))}
            </View>
          )}
        </View>
      ))}
      {customQuestions.length > 0 ? (
        <>
          <View style={[styles.sectionHeader, { borderLeftColor: '#E8472A' }]}>
            <View style={[styles.sectionNum, { backgroundColor: '#E8472A' }]}>
              <Text style={styles.sectionNumText}>+</Text>
            </View>
            <Text style={styles.sectionTitle}>Custom Questions</Text>
            <Text style={styles.sectionCount}>{customQuestions.length}</Text>
          </View>
          <View style={styles.questionsWrap}>
            {customQuestions.map((q, index) => (
              <View key={q.id} style={styles.questionCard}>
                <View style={styles.questionNumRow}>
                  <Text style={styles.questionNum}>C{index + 1}</Text>
                  <View style={styles.typeBadge}>
                    <Text style={styles.typeBadgeText}>{q.type}</Text>
                  </View>
                </View>
                <Text style={styles.questionText}>{q.question}</Text>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </View>
  );
}

function SurveyResults() {
  const responseKeys = Object.keys(SAMPLE_RESPONSES);

  return (
    <View>
      <View style={styles.resultsBanner}>
        <MaterialCommunityIcons name="chart-bar" size={20} color="#FF9800" />
        <Text style={styles.resultsBannerText}>
          Sample responses (n=100) for demonstration. Connect your survey tool to populate live data.
        </Text>
      </View>

      {responseKeys.map(qId => {
        const question = SURVEY_QUESTIONS.find(q => q.id === qId);
        if (!question) return null;
        const responses = SAMPLE_RESPONSES[qId];
        const total = Object.values(responses).reduce((a, b) => a + b, 0);
        const sorted = Object.entries(responses).sort((a, b) => b[1] - a[1]);

        return (
          <View key={qId} style={styles.resultCard}>
            <Text style={styles.resultQuestion}>{question.question}</Text>
            <Text style={styles.resultTotal}>{total} responses</Text>
            <HorizontalBarChart
              data={sorted.map(([label, count]) => ({
                label,
                value: Math.round((count / total) * 100),
              }))}
              height={sorted.length * 40}
              barColor={SECTION_COLORS[(question.section - 1) % SECTION_COLORS.length]}
              showLabels={false}
            />
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#12122A' },
  toggleRow: {
    flexDirection: 'row',
    backgroundColor: '#1A1A2E',
    borderBottomWidth: 1,
    borderBottomColor: '#2D2D44',
  },
  toggleBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', paddingVertical: 12, gap: 6 },
  toggleBtnActive: { borderBottomWidth: 3, borderBottomColor: '#E8472A' },
  toggleText: { color: '#9E9E9E', fontSize: 13, fontWeight: '600' },
  toggleTextActive: { color: '#E8472A' },
  container: { flex: 1, backgroundColor: '#12122A', paddingHorizontal: 16, paddingTop: 16 },
  headerCard: {
    flexDirection: 'row',
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
    gap: 12,
  },
  headerCardInfo: { flex: 1 },
  headerCardTitle: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  headerCardSub: { color: '#9E9E9E', fontSize: 12, marginTop: 4 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E35',
    borderRadius: 10,
    padding: 14,
    marginBottom: 4,
    borderLeftWidth: 3,
    gap: 10,
  },
  sectionNum: { width: 28, height: 28, borderRadius: 14, justifyContent: 'center', alignItems: 'center' },
  sectionNumText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  sectionTitle: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', flex: 1 },
  sectionCount: { color: '#9E9E9E', fontSize: 12 },
  questionsWrap: { backgroundColor: '#161628', borderRadius: 10, marginBottom: 10, overflow: 'hidden' },
  questionCard: { padding: 14, borderBottomWidth: 1, borderBottomColor: '#1E1E35' },
  questionNumRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 6 },
  questionNum: { color: '#9E9E9E', fontSize: 12, fontWeight: '700' },
  typeBadge: { borderRadius: 4, paddingHorizontal: 6, paddingVertical: 2 },
  typeBadgeText: { fontSize: 10, fontWeight: '700' },
  questionText: { color: '#FFFFFF', fontSize: 13, fontWeight: '600', lineHeight: 18, marginBottom: 8 },
  optionsList: { marginLeft: 4 },
  optionItem: { color: '#9E9E9E', fontSize: 12, lineHeight: 22 },
  resultsBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FF980022',
    borderRadius: 10,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  resultsBannerText: { color: '#FF9800', fontSize: 12, flex: 1, lineHeight: 16 },
  resultCard: {
    backgroundColor: '#1E1E35',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  resultQuestion: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', marginBottom: 4 },
  resultTotal: { color: '#9E9E9E', fontSize: 12, marginBottom: 10 },
  resultBar: { marginBottom: 8 },
  resultBarLabelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3 },
  resultBarLabel: { color: '#CCCCCC', fontSize: 12, flex: 1 },
  resultBarPct: { fontSize: 12, fontWeight: '700', marginLeft: 8 },
  resultBarBg: { height: 8, backgroundColor: '#2D2D44', borderRadius: 4, overflow: 'hidden' },
  resultBarFill: { height: 8, borderRadius: 4 },
  bottomPad: { height: 30 },
  fab: {
    position: 'absolute',
    right: 22,
    bottom: 28,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#E8472A',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
