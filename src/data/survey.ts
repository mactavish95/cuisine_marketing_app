/**
 * Pre-loaded 5-section customer survey for Vietnamese restaurant market research.
 * Used by the Survey Manager screen for display and response collection.
 */

import type { SurveyQuestion } from '../types';

export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  // Section 1: About You
  {
    id: 'q1_age',
    section: 1,
    sectionTitle: 'About You',
    question: 'How old are you?',
    type: 'single',
    options: ['Under 18', '18–24', '25–34', '35–44', '45–54', '55+'],
  },
  {
    id: 'q2_location',
    section: 1,
    sectionTitle: 'About You',
    question: 'Where do you live?',
    type: 'single',
    options: ['Surrey', 'Vancouver', 'Richmond', 'Burnaby', 'Other'],
  },
  {
    id: 'q3_occupation',
    section: 1,
    sectionTitle: 'About You',
    question: 'What is your occupation?',
    type: 'single',
    options: ['Student', 'Full-time employed', 'Part-time employed', 'Self-employed', 'Retired', 'Other'],
  },
  {
    id: 'q4_dining_with',
    section: 1,
    sectionTitle: 'About You',
    question: 'Who do you usually dine out with?',
    type: 'single',
    options: ['Alone', 'Friends', 'Family', 'Co-workers', 'Partner/Spouse'],
  },
  // Section 2: Dining Habits
  {
    id: 'q5_frequency',
    section: 2,
    sectionTitle: 'Dining Habits',
    question: 'How often do you eat out at restaurants?',
    type: 'single',
    options: ['Daily', 'A few times a week', 'Once a week', 'A few times a month', 'Rarely'],
  },
  {
    id: 'q6_cuisine',
    section: 2,
    sectionTitle: 'Dining Habits',
    question: 'What type of cuisine do you usually crave or eat most often?',
    type: 'single',
    options: ['Vietnamese', 'Chinese', 'Thai', 'Japanese', 'Western (burgers, pasta)', 'Other'],
  },
  {
    id: 'q7_decision_factors',
    section: 2,
    sectionTitle: 'Dining Habits',
    question: 'When choosing a restaurant, what factors influence your decision most? (Select up to 3)',
    type: 'multiple',
    options: [
      'Food quality',
      'Price',
      'Authenticity',
      'Location',
      'Service',
      'Ambiance',
      'Online reviews',
      'Dietary options (vegan, gluten-free, etc.)',
    ],
  },
  // Section 3: Vietnamese Cuisine Awareness
  {
    id: 'q8_vietnamese_before',
    section: 3,
    sectionTitle: 'Vietnamese Cuisine Awareness',
    question: 'Have you eaten Vietnamese food before?',
    type: 'single',
    options: ['Yes', 'No'],
  },
  {
    id: 'q9_dishes_enjoyed',
    section: 3,
    sectionTitle: 'Vietnamese Cuisine Awareness',
    question: 'If yes, what dishes do you usually enjoy? (Check all that apply)',
    type: 'multiple',
    options: [
      'Phở (noodle soup)',
      'Bánh mì (Vietnamese sandwich)',
      'Spring rolls (fresh or fried)',
      'Vermicelli bowls',
      'Other',
    ],
  },
  {
    id: 'q10_likelihood_try',
    section: 3,
    sectionTitle: 'Vietnamese Cuisine Awareness',
    question: 'If a new Vietnamese restaurant opened nearby, how likely would you be to try it?',
    type: 'single',
    options: ['Very likely', 'Somewhat likely', 'Neutral', 'Unlikely', 'Not interested'],
  },
  // Section 4: Preferences & Expectations
  {
    id: 'q11_dining_type',
    section: 4,
    sectionTitle: 'Preferences & Expectations',
    question: 'What type of dining experience appeals to you most?',
    type: 'single',
    options: ['Casual dine-in', 'Take-out or delivery', 'Café-style (quick bites)', 'Upscale dining'],
  },
  {
    id: 'q12_price_range',
    section: 4,
    sectionTitle: 'Preferences & Expectations',
    question: 'What price range do you typically expect to spend per person for a meal?',
    type: 'single',
    options: ['Under $10', '$10–$20', '$20–$30', 'Over $30'],
  },
  {
    id: 'q13_special_offerings',
    section: 4,
    sectionTitle: 'Preferences & Expectations',
    question: 'Would you be interested in special offerings such as themed nights, cooking classes, or Vietnamese coffee tastings?',
    type: 'single',
    options: ['Yes', 'Maybe', 'No'],
  },
  // Section 5: Discovery / Use-Case Scenarios
  {
    id: 'q14_discovery_channel',
    section: 5,
    sectionTitle: 'How Did You Find Us?',
    question: 'How would you most likely discover a new Vietnamese restaurant?',
    type: 'multiple',
    options: [
      'Google Search / AI Overview',
      'AI chat tool (ChatGPT, Claude, Perplexity)',
      'AI search by phone',
      'Planning with AI research tools',
      'Social media (Instagram, TikTok)',
      'Word of mouth / friend recommendation',
      'Yelp / Google Maps reviews',
    ],
  },
  {
    id: 'q15_open_feedback',
    section: 5,
    sectionTitle: 'How Did You Find Us?',
    question: 'Please share any other thoughts or suggestions:',
    type: 'open',
  },
];

export const SURVEY_SECTIONS = [
  { id: 1, title: 'About You', questionCount: 4 },
  { id: 2, title: 'Dining Habits', questionCount: 3 },
  { id: 3, title: 'Vietnamese Cuisine Awareness', questionCount: 3 },
  { id: 4, title: 'Preferences & Expectations', questionCount: 3 },
  { id: 5, title: 'How Did You Find Us?', questionCount: 2 },
];
