import {RootState} from '~shared/redux/redux-store';

export const selectIsOpenInviteFriendModal = (state: RootState) =>
  state.simpleModals.isOpenInviteFriend;

export const selectIsOpenClaimTokenSheet = (state: RootState) =>
  state.simpleModals.isOpenClaimTokenSheet;
