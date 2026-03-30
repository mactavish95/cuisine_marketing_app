/**
 * Customer persona profiles seeded from Vancouver Vietnamese restaurant demographic research.
 * Three representative profiles: Student, Young Professional, Family Man.
 */

import type { Persona } from '../types';

export const PERSONAS: Persona[] = [
  {
    id: 'john_student',
    name: 'John',
    age: 20,
    occupation: 'University Student',
    incomeLevel: 'Low – Moderate (Part-time jobs)',
    location: 'Burnaby (near campus)',
    foodPreferences: [
      'Quick meals like Bánh mì and bubble tea',
      'Trending foods from social media',
      'Affordable options under $15',
    ],
    behavioralPattern: 'Visits after classes or evenings; orders takeout or quick dine-in',
    familySize: 1,
    lifestyle: [
      'Busy schedule with classes and studying',
      'Eats out often with friends',
      'Looks for meals under $15',
    ],
    motivations: [
      'Affordable prices',
      'Fast service',
      'Casual, relaxed dining environment',
    ],
    segment: 'student',
  },
  {
    id: 'praise_professional',
    name: 'Praise Oguns',
    age: 36,
    occupation: 'HR Assistant',
    incomeLevel: '$100,000 / year',
    location: 'Vancouver (works downtown)',
    foodPreferences: [
      'Healthy meals like Phở or rice bowls',
      'Fresh ingredients and balanced flavors',
    ],
    behavioralPattern: 'Lunch takeout 2–3 times per week; uses delivery apps or phone orders',
    familySize: 2,
    lifestyle: [
      'Busy work schedule',
      'Prefers quick but healthy lunch options',
      'Often orders food delivery during workdays',
    ],
    motivations: [
      'Convenience',
      'Healthy and fresh food',
      'Reliable service',
    ],
    segment: 'young_professional',
  },
  {
    id: 'ahn_family',
    name: 'Ahn Minh',
    age: 58,
    occupation: 'Small supermarket owner',
    incomeLevel: 'Middle to high income',
    location: 'Richmond',
    foodPreferences: [
      'Traditional dishes like Gỏi cuốn and grilled meat rice plates',
      'Authentic flavors similar to home cooking',
    ],
    behavioralPattern: 'Weekend dine-in with family; orders multiple dishes to share',
    familySize: 5,
    lifestyle: [
      'Family-oriented',
      'Enjoys traditional Vietnamese food',
      'Dines out with family on weekends',
    ],
    motivations: [
      'Authentic cuisine',
      'Good portion sizes',
      'Friendly service',
    ],
    segment: 'family',
  },
];

export const RESTAURANT_OWNER_PERSONA = {
  name: 'Arun Masand',
  age: 39,
  occupation: 'Vietnamese restaurant owner',
  role: 'App primary user — manages marketing, offers, and customer engagement',
  goals: [
    'Tailor customized offers for each customer segment',
    'Increase repeat visits via loyalty rewards',
    'Track which campaigns perform best on Instagram and TikTok',
    'Plan event marketing for Vancouver festivals',
  ],
};
