import { configureStore } from '@reduxjs/toolkit';
import animeReducer from './animeSlice';
import uiReducer from './uiSlice';

export const store = configureStore({
  reducer: {
    anime: animeReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;