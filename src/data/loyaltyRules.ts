/**
 * Loyalty program configuration: tiers, streak rules, neighborhood bonus zones, partner missions.
 * All thresholds are defined here so the UI remains data-driven.
 */

import type { LoyaltyTier, NeighborhoodZone } from '../types';

export const LOYALTY_TIERS: LoyaltyTier[] = [
  {
    name: 'Bronze',
    minPoints: 0,
    maxPoints: 499,
    color: '#CD7F32',
    perks: [
      'Earn 1 point per $1 spent',
      'Birthday discount (5% off)',
      'Access to members-only deals',
    ],
    streakBonus: 'No streak bonus',
  },
  {
    name: 'Silver',
    minPoints: 500,
    maxPoints: 1499,
    color: '#A8A9AD',
    perks: [
      'Earn 1.5 points per $1 spent',
      'Birthday discount (10% off)',
      'Early access to seasonal promotions',
      'Free appetizer on 5th visit',
    ],
    streakBonus: '2x points on 3rd consecutive week ordering',
  },
  {
    name: 'Gold',
    minPoints: 1500,
    maxPoints: 2999,
    color: '#FFD700',
    perks: [
      'Earn 2 points per $1 spent',
      'Birthday discount (15% off)',
      'Priority pickup queue',
      'Monthly surprise reward',
      'Exclusive chef\'s special access',
    ],
    streakBonus: '3x points on 4-week streak; free delivery after 2nd consecutive week',
  },
  {
    name: 'Platinum',
    minPoints: 3000,
    maxPoints: null,
    color: '#E5E4E2',
    perks: [
      'Earn 3 points per $1 spent',
      'Birthday discount (20% off)',
      'Dedicated customer line',
      'Invite-only tasting events',
      'Partner mission bonuses',
      'Neighborhood champion badge',
    ],
    streakBonus: '5x points on 6-week streak; VIP table reservation priority',
  },
];

export const NEIGHBORHOOD_ZONES: NeighborhoodZone[] = [
  {
    name: 'Richmond',
    community: 'Vibrant Asian community hub',
    bonusMultiplier: 1.5,
    notes: '50% bonus points for orders placed in Richmond — stabilize supply in highest-density zone',
  },
  {
    name: 'East Vancouver',
    community: 'Diverse cultural mix',
    bonusMultiplier: 1.25,
    notes: '25% bonus points for East Vancouver orders — growing ethnic cuisine interest area',
  },
  {
    name: 'Burnaby',
    community: 'Students and young professionals',
    bonusMultiplier: 1.3,
    notes: '30% bonus points in Burnaby — student-dense zone near SFU/BCIT campuses',
  },
  {
    name: 'South Vancouver',
    community: 'Vietnamese / Little Saigon',
    bonusMultiplier: 1.4,
    notes: '40% bonus points in South Vancouver — core Vietnamese community engagement zone',
  },
];

export const STREAK_RULES = [
  {
    weeks: 2,
    reward: '1.5x points on all orders',
    badge: 'Consistent Customer',
  },
  {
    weeks: 3,
    reward: '2x points + free bubble tea',
    badge: 'Loyal Regular',
  },
  {
    weeks: 4,
    reward: '2.5x points + 10% off next order',
    badge: 'Super Fan',
  },
  {
    weeks: 6,
    reward: '5x points + free appetizer',
    badge: 'VIP Champion',
  },
];

export const PARTNER_MISSIONS = [
  {
    id: 'tnt_mission',
    title: 'TnT Shopper Mission',
    description: 'Show your TnT receipt to earn 200 bonus points',
    partnerName: 'TnT Supermarket',
    bonusPoints: 200,
    validUntil: '2026-12-31',
    eligibleTiers: ['Gold', 'Platinum'],
  },
  {
    id: 'review_mission',
    title: 'Google Review Champion',
    description: 'Leave a Google review (4+ stars) to earn 150 bonus points',
    partnerName: 'Google Business',
    bonusPoints: 150,
    validUntil: '2026-12-31',
    eligibleTiers: ['Silver', 'Gold', 'Platinum'],
  },
  {
    id: 'social_share_mission',
    title: 'Social Share Mission',
    description: 'Tag us in your Instagram or TikTok post to earn 100 bonus points',
    partnerName: 'Instagram / TikTok',
    bonusPoints: 100,
    validUntil: '2026-12-31',
    eligibleTiers: ['Bronze', 'Silver', 'Gold', 'Platinum'],
  },
  {
    id: 'event_festival_mission',
    title: 'Festival Attendee Mission',
    description: 'Show your festival wristband to earn 300 bonus points + free drink',
    partnerName: 'Vancouver Festivals 2026',
    bonusPoints: 300,
    validUntil: '2026-09-30',
    eligibleTiers: ['Silver', 'Gold', 'Platinum'],
  },
];

export const POINTS_PER_DOLLAR = 1;

export const getTierForPoints = (points: number): LoyaltyTier => {
  return (
    LOYALTY_TIERS.slice()
      .reverse()
      .find(tier => points >= tier.minPoints) ?? LOYALTY_TIERS[0]
  );
};
