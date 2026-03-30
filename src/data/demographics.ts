/**
 * Demographics seed data based on Vancouver cuisine industry research.
 * Sources: community area surveys, Vancouver phone usage statistics, social media analytics.
 */

import type { AgeGroup, PlatformUsage } from '../types';

export const COMMUNITY_AREAS = [
  {
    name: 'Richmond',
    description: 'Known for its vibrant Asian community, attracting a diverse clientele.',
    dominantEthnicity: 'Asian',
    keyOpportunity: 'Asian grocery store flyers, community events',
  },
  {
    name: 'East Vancouver',
    description: 'A mix of cultural backgrounds with a growing interest in ethnic cuisines.',
    dominantEthnicity: 'Mixed',
    keyOpportunity: 'Social media campaigns targeting diverse demographics',
  },
  {
    name: 'Burnaby',
    description: 'Residential area with a blend of families and young professionals.',
    dominantEthnicity: 'Mixed',
    keyOpportunity: 'Student outreach near SFU/BCIT campuses',
  },
  {
    name: 'South Vancouver',
    description: 'Significant Vietnamese population — Little Saigon (Yaletown), community events.',
    dominantEthnicity: 'Vietnamese',
    keyOpportunity: 'Community event sponsorship, flyer distribution at TnT',
  },
];

export const AGE_GROUPS: AgeGroup[] = [
  {
    ageRange: '16–24',
    label: 'Youth / Students',
    category: 'Youth',
    percentage: 30,
    expectation: 'Quick, affordable meals',
    frequency: 'Medium',
  },
  {
    ageRange: '25–40',
    label: 'Young Adults / Professionals',
    category: 'Young Adult',
    percentage: 45,
    expectation: 'Authentic, convenient',
    frequency: 'High',
  },
  {
    ageRange: '41–60',
    label: 'Adults / Families',
    category: 'Adult',
    percentage: 20,
    expectation: 'Dine-in experience',
    frequency: 'High',
  },
  {
    ageRange: '60+',
    label: 'Seniors',
    category: 'Senior',
    percentage: 5,
    expectation: 'Traditional and family meal',
    frequency: 'Low',
  },
];

export const AGE_SEGMENT_DETAILS = [
  {
    range: '25–35',
    label: 'Young Adults',
    income: '$30K–$70K',
    incomeTier: 'Low to mid',
    lifestyle: ['Busy', 'Social', 'Convenience-driven', 'Health-conscious'],
    culturalInsight: 'Non-Vietnamese: open to global cuisines via trends/friends. Vietnamese/Asian: comfort food + modern twists.',
    drivers: ['Aesthetic presentation (Instagram/TikTok)', 'Fast service + delivery apps', 'Unique menu items (fusion pho, Vietnamese iced coffee)'],
  },
  {
    range: '35–55',
    label: 'Middle-Aged Adults',
    income: '$60K–$120K+',
    incomeTier: 'Mid to high',
    lifestyle: ['Family-oriented', 'Career-focused', 'Prioritize convenience', 'Planned dining'],
    culturalInsight: 'Non-Vietnamese: familiar with pho/spring rolls. Vietnamese/Asian: authenticity and traditional flavors.',
    drivers: ['Consistent quality and taste', 'Family-friendly menu', 'Clean, comfortable environment'],
  },
  {
    range: '55+',
    label: 'Older Adults / Seniors',
    income: '$30K–$80K',
    incomeTier: 'Fixed/retirement',
    lifestyle: ['Slower-paced', 'Routine-based', 'Quiet hours preferred', 'Value personal interaction'],
    culturalInsight: 'Non-Vietnamese: stick to familiar dishes. Vietnamese/Asian: traditional recipes tied to culture and memory.',
    drivers: ['Authentic traditional flavors', 'Friendly attentive service', 'Quiet, relaxed atmosphere'],
  },
];

// Vancouver device usage: 58% iPhone, 42% Android
export const PHONE_USAGE = [
  { device: 'iPhone (iOS)', percentage: 58, priority: 1, color: '#1a1a2e' },
  { device: 'Android', percentage: 42, priority: 2, color: '#e94560' },
];

// Social media platforms — priority order for this restaurant
export const SOCIAL_PLATFORMS: PlatformUsage[] = [
  {
    platform: 'Instagram',
    percentage: 42,
    priority: 1,
    primaryAudience: 'Youth & Young Adults (16–35)',
    contentStrategy: 'Food photography, Reels, Stories, influencer collabs',
  },
  {
    platform: 'TikTok',
    percentage: 28,
    priority: 2,
    primaryAudience: 'Youth (16–24)',
    contentStrategy: 'Viral food videos, trending sounds, behind-the-scenes kitchen content',
  },
  {
    platform: 'Facebook',
    percentage: 22,
    priority: 3,
    primaryAudience: 'Adults & Seniors (35+)',
    contentStrategy: 'Community events, promotions, restaurant updates, group sharing',
  },
  {
    platform: 'X (Twitter)',
    percentage: 8,
    priority: 4,
    primaryAudience: 'Young Professionals (25–40)',
    contentStrategy: 'Real-time promotions, flash deals, announcements',
  },
];

export const SHOPPING_LOCATIONS = [
  {
    name: 'Local Markets (TnT Supermarket)',
    type: 'Asian Grocery',
    advertisingType: ['Flyer', 'Discount Coupon'],
    notes: 'Frequented for fresh ingredients by families seeking authentic Asian cooking supplies',
  },
  {
    name: 'Richmond Centre',
    type: 'Shopping Mall',
    advertisingType: ['Digital Screen', 'Flyer'],
    notes: 'Dining and shopping combined — high foot traffic from Richmond community',
  },
  {
    name: 'Metropolis at Metrotown',
    type: 'Shopping Mall',
    advertisingType: ['Digital Screen', 'Flyer'],
    notes: 'High foot traffic from Burnaby — young professionals and students',
  },
  {
    name: 'Asian Grocery Stores',
    type: 'Specialty Grocery',
    advertisingType: ['Flyer', 'In-store promotion'],
    notes: 'Popular for specialty items — promotes restaurant offerings to regular shoppers',
  },
];

export const LIFESTYLE_SEGMENTS = [
  {
    id: 'gym_goer',
    label: 'Gymmer',
    icon: '💪',
    intensity: 'High',
    dietNeeds: 'High protein, carb fluctuation, high vitamin for recovery',
    recommendedDishes: ['Pho with extra beef', 'Vermicelli with grilled chicken', 'Protein smoothie add-ons'],
  },
  {
    id: 'cyclist',
    label: 'Cyclist',
    icon: '🚴',
    intensity: 'Medium',
    dietNeeds: 'High carb, medium protein for medium-intensity exercise',
    recommendedDishes: ['Rice dishes with grilled meat', 'Bánh mì with lean protein', 'Fresh spring rolls'],
  },
  {
    id: 'runner',
    label: 'Runner',
    icon: '🏃',
    intensity: 'High',
    dietNeeds: 'High carb, high protein and vitamins for intensity and recovery',
    recommendedDishes: ['Pho broth (recovery)', 'Vermicelli bowls', 'Fresh salad rolls'],
  },
  {
    id: 'gamer',
    label: 'Gamer',
    icon: '🎮',
    intensity: 'Low',
    dietNeeds: 'Quick, high-calorie comfort food — high-volume carb + protein + energy drinks',
    recommendedDishes: ['Fried chicken rice bowl', 'Bubble tea', 'Late-night snack combos'],
  },
  {
    id: 'gardener',
    label: 'Gardener',
    icon: '🌱',
    intensity: 'Low',
    dietNeeds: 'Plant-based meals, leafy greens, fruit juice',
    recommendedDishes: ['Vegetarian pho', 'Garden salad rolls', 'Fresh fruit smoothie'],
  },
];
