/**
 * Redux store configuration with AsyncStorage persistence.
 */

import { configureStore } from '@reduxjs/toolkit';
import campaignReducer from './campaignSlice';
import offerReducer from './offerSlice';

export const store = configureStore({
  reducer: {
    campaigns: campaignReducer,
    offers: offerReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
