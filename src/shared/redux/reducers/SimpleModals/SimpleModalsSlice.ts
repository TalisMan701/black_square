import {createSlice, PayloadAction} from '@reduxjs/toolkit';

interface SimpleModalsState {
  isOpenInviteFriend: boolean;
  isOpenClaimTokenSheet: boolean;
}

const initialState: SimpleModalsState = {
  isOpenInviteFriend: false,
  isOpenClaimTokenSheet: false,
};

export const simpleModalsSlice = createSlice({
  name: 'simpleModals',
  initialState,
  reducers: {
    setIsOpenInviteFriendModal(state, {payload}: PayloadAction<boolean>) {
      state.isOpenInviteFriend = payload;
    },
    setIsOpenClaimTokenSheet(state, {payload}: PayloadAction<boolean>) {
      state.isOpenClaimTokenSheet = payload;
    }
  },
});

export const {
  setIsOpenInviteFriendModal,
  setIsOpenClaimTokenSheet
} = simpleModalsSlice.actions;
