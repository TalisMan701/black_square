import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IUser} from '~shared/types/IUser.ts';

interface UserState {
  user: IUser | null;
  token: string | null;
  shakeToggled: boolean;
  shakeDuration: number;
}

const initialState: UserState = {
  user: null,
  token: null,
  shakeToggled: false,
  shakeDuration: 500,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, {payload}: PayloadAction<IUser>) {
      state.user = payload;
    },
    setToken(state, {payload}: PayloadAction<string>) {
      state.token = payload;
    },
    setCredentials(state, action) {
      const {user, accessToken} = action.payload;
      state.user = user;
      state.token = accessToken;
    },
    logOut(state) {
      state.user = null;
      state.token = null;
    },
    shakeScreen(state, {payload}: PayloadAction<number | undefined>) {
      if (payload) {
        state.shakeDuration = payload;
      } else {
        state.shakeDuration = 500;
      }
      state.shakeToggled = !state.shakeToggled;
    },
  },
});

export const {
  setUser,
  logOut,
  setCredentials,
  setToken,
  shakeScreen,
} = userSlice.actions;
