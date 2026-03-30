/**
 * Ethnicity × religion dietary restriction data for inclusive menu planning.
 * Used by the Personalized Offer Engine to surface appropriate dish recommendations.
 */

import type { EthnicGroup, ReligionRule } from '../types';

export const ETHNIC_GROUPS: EthnicGroup[] = [
  {
    name: 'East Asian (Chinese, Korean, Japanese)',
    cuisineType: 'East Asian',
    proteinBase: ['Pork', 'Chicken'],
    restrictions: ['Japanese/Korean/Cantonese prefer seafood'],
    notes: 'Seafood preferred for Japanese, Korean, and Cantonese regions',
  },
  {
    name: 'Southeast Asian (Vietnamese, Thai, Indonesian, Malaysian, Filipino)',
    cuisineType: 'Southeast Asian',
    proteinBase: ['Pork', 'Chicken'],
    restrictions: ['Indonesian and Malaysian Muslims avoid pork'],
    notes: 'Pork and chicken are the dominant proteins; halal required for Muslim SEA customers',
  },
  {
    name: 'South Asian (Indian, Pakistani)',
    cuisineType: 'South Asian',
    proteinBase: ['Chicken'],
    restrictions: ['No beef', 'No pork'],
    notes: 'Chicken is the primary protein; vegetarian options popular; no beef or pork',
  },
  {
    name: 'Middle Eastern',
    cuisineType: 'Middle Eastern',
    proteinBase: ['Chicken', 'Lamb', 'Seafood'],
    restrictions: ['No pork', 'Halal required'],
    notes: 'Halal meat mandatory; pork strictly prohibited',
  },
  {
    name: 'Western / European',
    cuisineType: 'Western',
    proteinBase: ['Chicken', 'Beef', 'Pork', 'Seafood'],
    restrictions: [],
    notes: 'Generally no dietary restrictions — open to all menu items',
  },
];

export const RELIGION_RULES: ReligionRule[] = [
  {
    religion: 'Christianity',
    restrictions: ['Limited restrictions overall', 'Some prefer vegetarian during Lent (Feb–Apr)'],
    impact: 'Minimal year-round; seasonal vegetarian option useful during Lent',
    restaurantAction: 'Promote vegetarian pho and fresh salad rolls during Lent season',
  },
  {
    religion: 'Buddhism',
    restrictions: ['Often vegetarian or vegan', 'No meat on certain holy days'],
    impact: 'Prefer plant-based meals; avoid garlic and onion in some traditions',
    restaurantAction: 'Highlight vegetarian menu section; offer tofu pho as default option',
  },
  {
    religion: 'Islam',
    restrictions: ['Halal meat required', 'No pork', 'No alcohol in food preparation'],
    impact: 'Look for halal-certified or seafood options',
    restaurantAction: 'Display halal certification; offer clearly marked halal dishes and seafood alternatives',
  },
  {
    religion: 'Hinduism',
    restrictions: ['No beef', 'Many prefer vegetarian', 'Some avoid all meat'],
    impact: 'Prefer vegetarian, chicken, or seafood dishes; beef is strictly avoided',
    restaurantAction: 'Never suggest beef dishes; highlight chicken pho, vegetarian vermicelli',
  },
  {
    religion: 'Confucianism',
    restrictions: ['No strict dietary restrictions'],
    impact: 'Focus on family dining, hospitality, and shared dishes',
    restaurantAction: 'Emphasize family-style sharing portions and communal dining experience',
  },
];

// Cross-reference: ethnicity → likely religion(s) for Vancouver demographics
export const ETHNICITY_RELIGION_MAP: Record<string, string[]> = {
  'East Asian': ['Buddhism', 'Christianity', 'Confucianism'],
  'Southeast Asian': ['Buddhism', 'Christianity', 'Islam'],
  'South Asian': ['Hinduism', 'Islam', 'Sikhism', 'Christianity'],
  'Middle Eastern': ['Islam', 'Christianity'],
  'Western': ['Christianity', 'No religion'],
};

// Dish → dietary badge mapping for the offer engine
export const DISH_DIETARY_TAGS: Record<string, string[]> = {
  'Pho (Beef)': ['Halal-check', 'Gluten-free option'],
  'Pho (Chicken)': ['Halal-friendly', 'Gluten-free option'],
  'Pho (Vegetarian)': ['Vegetarian', 'Vegan option', 'Halal', 'Buddhist-friendly'],
  'Bánh mì': ['Pork-contains', 'Can customize'],
  'Gỏi cuốn (Fresh Spring Rolls)': ['No pork option', 'Gluten-free', 'Vegetarian option'],
  'Vermicelli Bowl': ['Gluten-free', 'Vegetarian option', 'High protein option'],
  'Grilled Meat Rice Plate': ['Halal-friendly option', 'No pork option'],
  'Fried Chicken Rice Bowl': ['No pork', 'High protein'],
  'Bubble Tea': ['Vegetarian', 'Vegan option'],
};
