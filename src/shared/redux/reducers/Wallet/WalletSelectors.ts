import {RootState} from '~shared/redux/redux-store';

export const selectWallet = (state: RootState) => state.wallet.wallet;
