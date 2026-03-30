/**
 * Redux slice for managing marketing campaigns.
 * Persisted to AsyncStorage via the store middleware.
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Campaign, CampaignStatus } from '../types';

interface CampaignState {
  campaigns: Campaign[];
}

const initialState: CampaignState = {
  campaigns: [
    {
      id: 'c1',
      name: 'Cherry Blossom Spring Launch',
      platform: 'instagram',
      contentType: 'reel',
      targetSegment: 'young_professional',
      status: 'active',
      createdAt: '2026-03-15T00:00:00Z',
      scheduledDate: '2026-03-29T10:00:00Z',
      notes: 'Cherry blossom-themed seasonal drinks + food reel for Instagram',
    },
    {
      id: 'c2',
      name: 'Student Week Promo',
      platform: 'tiktok',
      contentType: 'short_video',
      targetSegment: 'student',
      status: 'draft',
      createdAt: '2026-03-20T00:00:00Z',
      notes: 'Affordable meal combos for students — TikTok trending sound',
    },
    {
      id: 'c3',
      name: 'Family Sunday Dine-In',
      platform: 'facebook',
      contentType: 'post',
      targetSegment: 'family',
      status: 'draft',
      createdAt: '2026-03-22T00:00:00Z',
      notes: 'Kids eat free every Sunday dinner — Facebook community post',
    },
  ],
};

const campaignSlice = createSlice({
  name: 'campaigns',
  initialState,
  reducers: {
    addCampaign: (state, action: PayloadAction<Campaign>) => {
      state.campaigns.push(action.payload);
    },
    updateCampaignStatus: (
      state,
      action: PayloadAction<{ id: string; status: CampaignStatus }>
    ) => {
      const campaign = state.campaigns.find(c => c.id === action.payload.id);
      if (!campaign) {
        throw new Error(`Campaign with id ${action.payload.id} not found`);
      }
      campaign.status = action.payload.status;
    },
    deleteCampaign: (state, action: PayloadAction<string>) => {
      state.campaigns = state.campaigns.filter(c => c.id !== action.payload);
    },
  },
});

export const { addCampaign, updateCampaignStatus, deleteCampaign } = campaignSlice.actions;
export default campaignSlice.reducer;
