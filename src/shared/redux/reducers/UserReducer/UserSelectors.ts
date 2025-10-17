import {RootState} from '~shared/redux/redux-store';

export const selectCurrentUser = (state: RootState) => state.user.user;
export const selectShakeToggled = (state: RootState) => state.user.shakeToggled;
export const selectShakeDuration = (state: RootState) => state.user.shakeDuration;

export const selectCurrentToken = (state: RootState) => state.user.token;
