import {RootState} from '~shared/redux/redux-store';

export const selectSkinSelected = (state: RootState) => state.settings.skinSelected;

export const selectOnboarding = (state: RootState) => state.settings.onboarding;
