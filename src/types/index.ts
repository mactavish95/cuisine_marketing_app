/**
 * Shared TypeScript interfaces for the Cuisine Marketing Dashboard.
 * All timestamps use UTC via date-fns.
 */

export interface AgeGroup {
  label: string;
  category: string;
  percentage: number;
  expectation: string;
  frequency: 'Low' | 'Medium' | 'High';
  ageRange: string;
}

export interface PlatformUsage {
  platform: string;
  percentage: number;
  priority: number;
  primaryAudience: string;
  contentStrategy: string;
}

export interface Persona {
  id: string;
  name: string;
  age: number;
  occupation: string;
  incomeLevel: string;
  location: string;
  foodPreferences: string[];
  behavioralPattern: string;
  familySize: number | string;
  lifestyle: string[];
  motivations: string[];
  segment: 'student' | 'young_professional' | 'family' | 'senior';
}

export interface EthnicGroup {
  name: string;
  cuisineType: string;
  proteinBase: string[];
  restrictions: string[];
  notes: string;
}

export interface ReligionRule {
  religion: string;
  restrictions: string[];
  impact: string;
  restaurantAction: string;
}

export interface CustomerSegment {
  id: string;
  name: string;
  description: string;
  characteristics: string[];
  offerType: string;
  targetDays: string[];
  discount?: string;
}

export interface VancouverEvent {
  id: string;
  name: string;
  dateRange: string;
  startDate: string;
  endDate: string;
  type: 'festival' | 'concert' | 'fair' | 'cultural' | 'sports';
  location: string;
  opportunity: string;
  recommendedCampaign: string;
  boothEligible: boolean;
}

export interface LoyaltyTier {
  name: string;
  minPoints: number;
  maxPoints: number | null;
  color: string;
  perks: string[];
  streakBonus: string;
}

export interface NeighborhoodZone {
  name: string;
  community: string;
  bonusMultiplier: number;
  notes: string;
}

export interface DietaryProfile {
  ethnicity: string;
  religions: string[];
  restrictions: string[];
  preferredDishes: string[];
}

export type CampaignStatus = 'draft' | 'active' | 'completed' | 'paused';
export type SocialPlatform = 'instagram' | 'tiktok' | 'facebook' | 'x';
export type ContentType = 'post' | 'story' | 'reel' | 'short_video';

export interface Campaign {
  id: string;
  name: string;
  platform: SocialPlatform;
  contentType: ContentType;
  targetSegment: string;
  status: CampaignStatus;
  createdAt: string;
  scheduledDate?: string;
  notes: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  targetSegment: string;
  discountType: 'percentage' | 'fixed' | 'freeItem';
  discountValue: number | string;
  conditions: string[];
  validDays: string[];
  active: boolean;
  timeStart?: string;
  timeEnd?: string;
  dietaryTags?: string[];
  recommendedDishes?: string[];
}

export interface OfferSuggestion {
  title: string;
  description: string;
  discountType: 'percentage' | 'fixed' | 'freeItem';
  discountValue: number | string;
  validDays: string[];
  timeStart: string;
  timeEnd: string;
  conditions: string[];
  dietaryTags: string[];
  recommendedDishes: string[];
}

export interface SurveyQuestion {
  id: string;
  section: number;
  sectionTitle: string;
  question: string;
  type: 'single' | 'multiple' | 'open';
  options?: string[];
}
