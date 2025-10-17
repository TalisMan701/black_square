import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface SettingsState {
  skinSelected: number;
  onboarding: boolean;
}

const initialState: SettingsState = {
  skinSelected: 0,
  onboarding: false,
};

export const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSkinSelected(state, {payload}: PayloadAction<number>) {
      state.skinSelected = payload;
    },
    setOnboarding(state, {payload}: PayloadAction<boolean>) {
      state.onboarding = payload;
    },
  },
});

export const {setSkinSelected, setOnboarding} = settingsSlice.actions;
