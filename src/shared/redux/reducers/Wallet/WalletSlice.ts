import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IWallet} from '~shared/types/IWallet';

interface WalletState {
  wallet: IWallet | null;
}

const initialState: WalletState = {
  wallet: null,
};

export const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    setWallet(state, {payload}: PayloadAction<IWallet>) {
      state.wallet = payload;
    },
    addBalance(state, {payload}: PayloadAction<number>) {
      if (state.wallet) {
        state.wallet.balance = Number(state.wallet.balance) + Number(payload);
      }
    },
    takeAwayBalance(state, {payload}: PayloadAction<number>) {
      if (state.wallet) {
        state.wallet.balance = Number(state.wallet.balance) - Number(payload);
      }
    },
  },
});

export const {setWallet, takeAwayBalance, addBalance} = walletSlice.actions;
