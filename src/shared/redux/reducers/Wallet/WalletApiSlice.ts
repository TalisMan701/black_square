import {apiSlice} from '~shared/api/apiSlice.ts';
import {ITicket, IWallet} from '~shared/types/IWallet.ts';

interface IGetPointsResponse {
  points: number;
}

export const walletApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getWallet: builder.mutation<IWallet[], void>({
      query: () => ({
        url: 'wallet/my',
        method: 'GET',
      }),
    }),
  }),
});

export const {useGetWalletMutation} = walletApiSlice;
