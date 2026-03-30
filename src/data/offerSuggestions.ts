/**
 * Smart suggestion presets for each of the 9 customer segments.
 * Auto-populates the Offer Builder form when a segment is selected,
 * derived directly from the Vancouver cuisine industry research document.
 */

import type { OfferSuggestion } from '../types';

const ALL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const WEEKEND_DINNER = ['Friday', 'Saturday', 'Sunday'];
const WEEKDAYS_QUIET = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'];

export interface SegmentMeta {
  id: string;
  label: string;
  icon: string;
  color: string;
  category: 'behavioral' | 'lifestyle';
  description: string;
  keyInsight: string;
}

export const SEGMENT_META: SegmentMeta[] = [
  {
    id: 'student',
    label: 'Student',
    icon: 'school',
    color: '#FF9800',
    category: 'behavioral',
    description: 'University/college students seeking quick, affordable meals under $15',
    keyInsight: 'Attracted by trending foods, social media buzz, and affordable pricing',
  },
  {
    id: 'young_professional',
    label: 'Young Professional',
    icon: 'briefcase',
    color: '#2196F3',
    category: 'behavioral',
    description: 'Office workers aged 25–40 who prioritize health, speed, and delivery',
    keyInsight: 'Values convenience and fresh, healthy options during weekday lunch hours',
  },
  {
    id: 'family',
    label: 'Family',
    icon: 'home-heart',
    color: '#4CAF50',
    category: 'behavioral',
    description: 'Families and couples aged 35–60 who enjoy weekend dine-in experiences',
    keyInsight: 'Driven by shareable portions, family-friendly menu, and authentic flavors',
  },
  {
    id: 'senior',
    label: 'Senior',
    icon: 'account-clock',
    color: '#9C27B0',
    category: 'behavioral',
    description: 'Customers 60+ who value traditional Vietnamese food and quiet dine-in',
    keyInsight: 'Highest retention rate (90%); builds long-term loyalty with consistent quality',
  },
  {
    id: 'gym_goer',
    label: 'Gym Goer',
    icon: 'dumbbell',
    color: '#F44336',
    category: 'lifestyle',
    description: 'High-intensity exercise lifestyle requiring protein-heavy recovery meals',
    keyInsight: 'Needs high protein + carb fluctuation + vitamins for workout recovery',
  },
  {
    id: 'cyclist',
    label: 'Cyclist',
    icon: 'bike',
    color: '#009688',
    category: 'lifestyle',
    description: 'Medium-intensity cyclists needing high-carb fuel for sustained rides',
    keyInsight: 'Pre- and post-ride refuelling window — carb-heavy meals with lean protein',
  },
  {
    id: 'runner',
    label: 'Runner',
    icon: 'run',
    color: '#FFC107',
    category: 'lifestyle',
    description: 'High-intensity runners requiring carb + protein + vitamin recovery meals',
    keyInsight: 'Pho broth is ideal for recovery — sodium, hydration, and light protein',
  },
  {
    id: 'gamer',
    label: 'Gamer',
    icon: 'controller-classic',
    color: '#00BCD4',
    category: 'lifestyle',
    description: 'Late-night gamers seeking quick, high-calorie comfort food and delivery',
    keyInsight: 'Orders peak 20:00–23:00; prefers delivery; high-volume carb + energy drinks',
  },
  {
    id: 'gardener',
    label: 'Gardener',
    icon: 'leaf',
    color: '#8BC34A',
    category: 'lifestyle',
    description: 'Plant-based lifestyle focused on leafy greens, fresh ingredients, fruit juice',
    keyInsight: 'Appeals to Buddhist and vegetarian customers; vegan preparation on request',
  },
];

export const OFFER_SUGGESTIONS: Record<string, OfferSuggestion> = {
  student: {
    title: 'Student Discount',
    description: '10% off any order with valid student ID — quick, affordable meals under $15',
    discountType: 'percentage',
    discountValue: 10,
    validDays: WEEKDAYS,
    timeStart: '10:00',
    timeEnd: '21:00',
    conditions: [
      'Show valid student ID at pickup or delivery',
      'Valid Monday–Friday only',
      'Not combinable with other offers',
      'Maximum discount $5 per order',
    ],
    dietaryTags: ['Vegetarian option', 'Halal-friendly', 'Gluten-free option'],
    recommendedDishes: ['Bánh mì', 'Bubble tea', 'Vermicelli bowl', 'Fresh spring rolls'],
  },

  young_professional: {
    title: 'Weekday Lunch Combo',
    description: 'Fast pickup combo for busy professionals — main dish + drink, ready in 10 min',
    discountType: 'fixed',
    discountValue: 3,
    validDays: WEEKDAYS,
    timeStart: '11:00',
    timeEnd: '14:00',
    conditions: [
      'Valid 11:00–14:00 Monday–Friday',
      'Dine-in or pickup only',
      'Includes main dish + one drink',
    ],
    dietaryTags: ['Halal-friendly', 'High protein option', 'Gluten-free option'],
    recommendedDishes: ['Phở (chicken)', 'Rice bowl with grilled meat', 'Fresh salad rolls', 'Vietnamese iced coffee'],
  },

  family: {
    title: 'Kids Eat Free',
    description: 'One free kids meal with every adult entrée — family dine-in Friday to Sunday dinner',
    discountType: 'freeItem',
    discountValue: 'Kids meal',
    validDays: WEEKEND_DINNER,
    timeStart: '17:00',
    timeEnd: '21:00',
    conditions: [
      'Dine-in only',
      'Valid Friday–Sunday 17:00–21:00',
      'One free kids meal per adult entrée',
      'Kids under 10 years old',
    ],
    dietaryTags: ['Halal-friendly', 'Vegetarian option', 'No pork option'],
    recommendedDishes: ['Gỏi cuốn (fresh spring rolls)', 'Phở (family pot)', 'Grilled meat rice plate', 'Vermicelli sharing bowl'],
  },

  senior: {
    title: 'Senior Early Bird Special',
    description: '15% off traditional dishes during quiet morning-to-afternoon hours',
    discountType: 'percentage',
    discountValue: 15,
    validDays: WEEKDAYS_QUIET,
    timeStart: '11:00',
    timeEnd: '16:00',
    conditions: [
      'Valid 11:00–16:00 Monday–Thursday',
      'Seniors 60+ only',
      'Dine-in preferred',
      'Not valid on public holidays',
    ],
    dietaryTags: ['Halal-friendly', 'Vegetarian option', 'Low-sodium option'],
    recommendedDishes: ['Traditional phở (beef or chicken)', 'Gỏi cuốn', 'Grilled meat rice plate', 'Steamed rice with vegetables'],
  },

  gym_goer: {
    title: 'High-Protein Athlete Bundle',
    description: '$2 off protein bundle — extra beef pho + vermicelli + salad rolls for gym recovery',
    discountType: 'fixed',
    discountValue: 2,
    validDays: ALL_DAYS,
    timeStart: '08:00',
    timeEnd: '21:00',
    conditions: [
      'Bundle pricing — add-on protein portion included',
      'Available all day, every day',
      'Can upgrade to double protein for $3 more',
    ],
    dietaryTags: ['High protein', 'Gluten-free option', 'No added sugar option'],
    recommendedDishes: ['Phở with extra beef', 'Vermicelli with grilled chicken', 'Fresh salad rolls', 'Protein smoothie add-on'],
  },

  cyclist: {
    title: 'Cyclist Carb Boost Combo',
    description: 'High-carb meal bundle — rice + Bánh mì + fresh juice for sustained cycling energy',
    discountType: 'fixed',
    discountValue: 2,
    validDays: ALL_DAYS,
    timeStart: '07:00',
    timeEnd: '20:00',
    conditions: [
      'Available all day, every day',
      'Ideal for pre- or post-ride refuelling',
    ],
    dietaryTags: ['High carb', 'Halal-friendly', 'No added sugar option', 'Vegetarian option'],
    recommendedDishes: ['Rice dishes with grilled meat', 'Bánh mì with lean protein', 'Fresh spring rolls', 'Mango or lychee juice'],
  },

  runner: {
    title: 'Runner Recovery Meal Deal',
    description: 'Post-run recovery bundle — pho broth + salad rolls + vitamin-rich fresh juice',
    discountType: 'fixed',
    discountValue: 2,
    validDays: ALL_DAYS,
    timeStart: '06:00',
    timeEnd: '21:00',
    conditions: [
      'Available all day, every day',
      'Broth can be upgraded to full pho for $2 more',
    ],
    dietaryTags: ['High protein', 'High carb', 'Vitamin-rich', 'Gluten-free option'],
    recommendedDishes: ['Phở broth (recovery)', 'Vermicelli bowls', 'Fresh salad rolls', 'Fresh-pressed fruit juice'],
  },

  gamer: {
    title: 'Gamer Night Combo',
    description: '$2 off late-night comfort food — fried chicken rice bowl + bubble tea for gaming sessions',
    discountType: 'fixed',
    discountValue: 2,
    validDays: ALL_DAYS,
    timeStart: '20:00',
    timeEnd: '23:00',
    conditions: [
      'Valid 20:00–23:00 daily',
      'Takeout and delivery only',
      'Add energy drink for $1.50 extra',
    ],
    dietaryTags: ['High calorie', 'High protein', 'No pork option'],
    recommendedDishes: ['Fried chicken rice bowl', 'Bubble tea', 'Bánh mì (late-night)', 'Late-night snack combo'],
  },

  gardener: {
    title: 'Plant-Based Garden Bundle',
    description: 'Fully plant-based meal — vegetarian pho + garden rolls + fruit smoothie',
    discountType: 'fixed',
    discountValue: 2,
    validDays: ALL_DAYS,
    timeStart: '08:00',
    timeEnd: '21:00',
    conditions: [
      'Available all day, every day',
      'All items are fully vegetarian',
      'Can request vegan preparation (no fish sauce)',
    ],
    dietaryTags: ['Vegetarian', 'Vegan option', 'Halal', 'Buddhist-friendly', 'No pork'],
    recommendedDishes: ['Vegetarian phở', 'Garden salad rolls', 'Fresh fruit smoothie', 'Steamed tofu with vegetables'],
  },
};

export const ALL_DIETARY_TAGS = [
  'Halal-friendly',
  'Halal (certified)',
  'Vegetarian option',
  'Vegetarian',
  'Vegan option',
  'Gluten-free option',
  'High protein',
  'High carb',
  'Low-sodium option',
  'No pork',
  'No pork option',
  'No added sugar option',
  'High calorie',
  'Vitamin-rich',
  'Buddhist-friendly',
];

export const getSegmentMeta = (id: string): SegmentMeta =>
  SEGMENT_META.find(s => s.id === id) ?? SEGMENT_META[0];
