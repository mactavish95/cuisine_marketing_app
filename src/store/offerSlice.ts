/**
 * Redux slice for managing personalized offers.
 * Seed data enriched with timeStart/timeEnd, dietaryTags, and recommendedDishes.
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Offer } from '../types';

interface OfferState {
  offers: Offer[];
}

const ALL_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const WEEKEND_DINNER = ['Friday', 'Saturday', 'Sunday'];
const WEEKDAYS_QUIET = ['Monday', 'Tuesday', 'Wednesday', 'Thursday'];

const initialState: OfferState = {
  offers: [
    // --- Behavioral segments ---
    {
      id: 'o1',
      title: 'Student Discount',
      description: '10% off any order with valid student ID — affordable meals under $15',
      targetSegment: 'student',
      discountType: 'percentage',
      discountValue: 10,
      conditions: [
        'Show valid student ID at pickup',
        'Valid Monday–Friday only',
        'Not combinable with other offers',
        'Maximum discount $5 per order',
      ],
      validDays: WEEKDAYS,
      timeStart: '10:00',
      timeEnd: '21:00',
      dietaryTags: ['Vegetarian option', 'Halal-friendly', 'Gluten-free option'],
      recommendedDishes: ['Bánh mì', 'Bubble tea', 'Vermicelli bowl', 'Fresh spring rolls'],
      active: true,
    },
    {
      id: 'o2',
      title: 'Weekday Lunch Combo',
      description: 'Fast pickup combo for busy professionals — main dish + drink, ready in 10 min',
      targetSegment: 'young_professional',
      discountType: 'fixed',
      discountValue: 3,
      conditions: [
        'Valid 11:00–14:00 Monday–Friday',
        'Dine-in or pickup only',
        'Includes main + one drink',
      ],
      validDays: WEEKDAYS,
      timeStart: '11:00',
      timeEnd: '14:00',
      dietaryTags: ['Halal-friendly', 'High protein option', 'Gluten-free option'],
      recommendedDishes: ['Phở (chicken)', 'Rice bowl with grilled meat', 'Fresh salad rolls', 'Vietnamese iced coffee'],
      active: true,
    },
    {
      id: 'o3',
      title: 'Kids Eat Free',
      description: 'One free kids meal with every adult entrée — family dine-in Friday to Sunday',
      targetSegment: 'family',
      discountType: 'freeItem',
      discountValue: 'Kids meal',
      conditions: [
        'Dine-in only',
        'Valid Friday–Sunday 17:00–21:00',
        'One free kids meal per adult entrée',
        'Kids under 10 years old',
      ],
      validDays: WEEKEND_DINNER,
      timeStart: '17:00',
      timeEnd: '21:00',
      dietaryTags: ['Halal-friendly', 'Vegetarian option', 'No pork option'],
      recommendedDishes: ['Gỏi cuốn (fresh spring rolls)', 'Phở (family pot)', 'Grilled meat rice plate', 'Vermicelli sharing bowl'],
      active: true,
    },
    {
      id: 'o4',
      title: 'Senior Early Bird Special',
      description: '15% off traditional dishes for seniors during quiet morning and afternoon hours',
      targetSegment: 'senior',
      discountType: 'percentage',
      discountValue: 15,
      conditions: [
        'Valid 11:00–16:00 Monday–Thursday',
        'Seniors 60+ only (no ID required — server discretion)',
        'Dine-in preferred',
        'Not valid on public holidays',
      ],
      validDays: WEEKDAYS_QUIET,
      timeStart: '11:00',
      timeEnd: '16:00',
      dietaryTags: ['Halal-friendly', 'Vegetarian option', 'Low-sodium option'],
      recommendedDishes: ['Traditional phở (beef or chicken)', 'Gỏi cuốn', 'Grilled meat rice plate', 'Steamed rice with vegetables'],
      active: true,
    },
    // --- Lifestyle segments ---
    {
      id: 'o5',
      title: 'High-Protein Athlete Bundle',
      description: 'Extra protein pho + fresh salad rolls + electrolyte drink — ideal for gym goers and runners',
      targetSegment: 'gym_goer',
      discountType: 'fixed',
      discountValue: 2,
      conditions: [
        'Bundle pricing — add-on protein portion included',
        'Available all day, every day',
        'Can upgrade to double protein for $3 more',
      ],
      validDays: ALL_DAYS,
      timeStart: '08:00',
      timeEnd: '21:00',
      dietaryTags: ['High protein', 'Gluten-free option', 'No added sugar option'],
      recommendedDishes: ['Phở with extra beef', 'Vermicelli with grilled chicken', 'Fresh salad rolls', 'Protein smoothie add-on'],
      active: true,
    },
    {
      id: 'o6',
      title: 'Gamer Night Combo',
      description: 'Fried chicken rice bowl + bubble tea — high-calorie comfort food for late-night gaming sessions',
      targetSegment: 'gamer',
      discountType: 'fixed',
      discountValue: 2,
      conditions: [
        'Valid 20:00–23:00 daily',
        'Takeout and delivery only',
        'Add energy drink for $1.50 extra',
      ],
      validDays: ALL_DAYS,
      timeStart: '20:00',
      timeEnd: '23:00',
      dietaryTags: ['High calorie', 'High protein', 'No pork option'],
      recommendedDishes: ['Fried chicken rice bowl', 'Bubble tea', 'Bánh mì (late-night)', 'Late-night snack combo'],
      active: false,
    },
    {
      id: 'o7',
      title: 'Cyclist Carb Boost Combo',
      description: 'High-carb meal bundle for cyclists — rice + Bánh mì + fresh juice for sustained energy',
      targetSegment: 'cyclist',
      discountType: 'fixed',
      discountValue: 2,
      conditions: [
        'Available all day, every day',
        'Ideal for pre- or post-ride refuelling',
      ],
      validDays: ALL_DAYS,
      timeStart: '07:00',
      timeEnd: '20:00',
      dietaryTags: ['High carb', 'Halal-friendly', 'No added sugar option', 'Vegetarian option'],
      recommendedDishes: ['Rice dishes with grilled meat', 'Bánh mì with lean protein', 'Fresh spring rolls', 'Mango or lychee juice'],
      active: true,
    },
    {
      id: 'o8',
      title: 'Runner Recovery Meal Deal',
      description: 'Post-run recovery bundle — pho broth + salad rolls + vitamin-rich fresh juice',
      targetSegment: 'runner',
      discountType: 'fixed',
      discountValue: 2,
      conditions: [
        'Available all day, every day',
        'Broth can be upgraded to full pho for $2 more',
      ],
      validDays: ALL_DAYS,
      timeStart: '06:00',
      timeEnd: '21:00',
      dietaryTags: ['High protein', 'High carb', 'Vitamin-rich', 'Gluten-free option'],
      recommendedDishes: ['Phở broth (recovery)', 'Vermicelli bowls', 'Fresh salad rolls', 'Fresh-pressed fruit juice'],
      active: true,
    },
    {
      id: 'o9',
      title: 'Plant-Based Garden Bundle',
      description: 'Fully plant-based meal for gardeners and vegans — vegetarian pho + garden rolls + fruit smoothie',
      targetSegment: 'gardener',
      discountType: 'fixed',
      discountValue: 2,
      conditions: [
        'Available all day, every day',
        'All items are fully vegetarian',
        'Can request vegan preparation (no fish sauce)',
      ],
      validDays: ALL_DAYS,
      timeStart: '08:00',
      timeEnd: '21:00',
      dietaryTags: ['Vegetarian', 'Vegan option', 'Halal', 'Buddhist-friendly', 'No pork'],
      recommendedDishes: ['Vegetarian phở', 'Garden salad rolls', 'Fresh fruit smoothie', 'Steamed tofu with vegetables'],
      active: true,
    },
  ],
};

const offerSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {
    addOffer: (state, action: PayloadAction<Offer>) => {
      state.offers.push(action.payload);
    },
    updateOffer: (state, action: PayloadAction<Offer>) => {
      const idx = state.offers.findIndex(o => o.id === action.payload.id);
      if (idx === -1) {
        throw new Error(`Offer with id ${action.payload.id} not found`);
      }
      state.offers[idx] = action.payload;
    },
    toggleOfferActive: (state, action: PayloadAction<string>) => {
      const offer = state.offers.find(o => o.id === action.payload);
      if (!offer) {
        throw new Error(`Offer with id ${action.payload} not found`);
      }
      offer.active = !offer.active;
    },
    deleteOffer: (state, action: PayloadAction<string>) => {
      state.offers = state.offers.filter(o => o.id !== action.payload);
    },
  },
});

export const { addOffer, updateOffer, toggleOfferActive, deleteOffer } = offerSlice.actions;
export default offerSlice.reducer;
