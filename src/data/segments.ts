/**
 * Behavioral customer segments — grouped by how customers use the restaurant.
 * Includes decision-making path data for flowchart rendering.
 */

import type { CustomerSegment } from '../types';

export const BEHAVIORAL_SEGMENTS: CustomerSegment[] = [
  {
    id: 'student',
    name: 'Student',
    description: 'University/college students seeking quick, affordable meals',
    characteristics: [
      'Limited budget (under $15)',
      'Prefers casual dining',
      'Interested in trendy or shareable foods',
      'Often orders takeout or eats with friends',
    ],
    offerType: '10% off with student ID',
    targetDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    discount: '10%',
  },
  {
    id: 'young_professional',
    name: 'Young Professional',
    description: 'Office workers aged 25–40 who prioritize convenience and health',
    characteristics: [
      'Medium income ($30K–$70K)',
      'Values convenience and efficiency',
      'Interested in healthy meal options',
      'Frequently uses delivery apps',
    ],
    offerType: 'Fast pickup combo (weekday lunch)',
    targetDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    discount: 'Combo bundle pricing',
  },
  {
    id: 'family',
    name: 'Family',
    description: 'Families and couples aged 35–60 who enjoy dine-in experiences',
    characteristics: [
      'Medium to high income ($60K–$120K+)',
      'Values portion sizes and shareables',
      'Interested in healthy meal options',
      'Frequently dines in',
    ],
    offerType: 'Kids eat free (dinner dine-in)',
    targetDays: ['Friday', 'Saturday', 'Sunday'],
    discount: 'Free kids meal with adult entree',
  },
  {
    id: 'senior',
    name: 'Senior',
    description: 'Customers 60+ who appreciate traditional Vietnamese food',
    characteristics: [
      'Fixed or retirement income ($30K–$80K)',
      'Prefers comfortable dine-in environments',
      'Often orders multiple dishes to share',
      'Values authentic flavors and good portion sizes',
    ],
    offerType: 'Traditional dishes promotion + quiet hours',
    targetDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    discount: 'Senior early-bird special',
  },
];

// Decision-making flow nodes for the behavioral flowchart
export const DECISION_FLOW = {
  entry: 'Customer Arrives / Opens App',
  intents: [
    {
      id: 'quick_budget',
      label: 'Quick meal / budget',
      paths: ['student', 'young_professional'],
    },
    {
      id: 'family_dine_in',
      label: 'Family / dine-in',
      paths: ['family', 'senior'],
    },
    {
      id: 'convenience',
      label: 'Convenience',
      paths: ['delivery_bulk', 'loyalty'],
    },
  ],
  offers: {
    student: 'Student Offer: 10% off + fast pickup',
    young_professional: 'Professional Combo: fast pickup + healthy bowl',
    family: 'Family Offer: kids eat free + share dishes',
    senior: 'Senior: traditional dishes + quiet hours',
    delivery_bulk: 'Bulk order discount (low-density zones)',
    loyalty: 'Earn loyalty points + streak bonus',
  },
  loyaltyTiers: {
    bronze: 'Basic points accrual',
    silver: 'Streak bonus + early access promos',
    gold_platinum: 'Partner missions + neighborhood bonus',
  },
};

// Lunch / Dinner / Delivery behavioral grouping
export const TIME_SEGMENTS = [
  {
    id: 'lunch',
    label: 'Lunch Customers',
    time: '11:00–14:00',
    primaryPersonas: ['Office workers'],
    preference: 'Quick meals and takeout',
  },
  {
    id: 'dinner',
    label: 'Dinner Customers',
    time: '17:00–21:00',
    primaryPersonas: ['Families', 'Couples'],
    preference: 'Dine-in experiences',
  },
  {
    id: 'delivery',
    label: 'Takeout & Delivery',
    time: 'All day',
    primaryPersonas: ['Busy professionals', 'Students'],
    preference: 'Food ordered at home via app',
  },
];
