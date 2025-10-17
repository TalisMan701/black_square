import {apiSlice} from '~shared/api/apiSlice.ts';
import {IUser} from '~shared/types/IUser.ts';
import {IProduct} from '~shared/types/IProduct.ts';

interface IGetReferralsRewardResponse {
  chatId: string;
  lastClaimDate: number;
  rewardCount: number;
}

interface IClaimReferralsRewardResponse {
  message: string;
  reward: number;
}

interface IGetUserInfoResponse {
  dataValues: IUser;
  isNewRecord: boolean;
  isPremium: boolean;
  premiumTimestamp?: number;
  uniqno: number;
}

interface IGetPaymentLinkResponse {
  message: string;
}

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: '/auth',
        method: 'POST',
        body: {...credentials},
      }),
    }),
    me: builder.mutation<IUser, void>({
      query: () => ({
        url: 'account/me',
        method: 'GET',
      }),
    }),
    getUserReferrals: builder.query<IUser[], void>({
      query: () => ({
        url: 'account/my-referals',
        method: 'GET',
      }),
    }),
    getUserReferralsAllLines: builder.query<number[], void>({
      query: () => ({
        url: 'account/all-lines',
        method: 'GET',
      }),
    }),
    getInviteLink: builder.mutation<any, void>({
      query: () => ({
        url: 'account/link',
        method: 'GET',
      }),
    }),
    getPaymentLink: builder.mutation<string, string>({
      query: (articleId) => ({
        url: 'article/buy',
        method: 'POST',
        body: {articleId},
      }),
    }),
    getProducts: builder.query<IProduct[], void>({
      query: () => ({
        url: 'article',
        method: 'GET',
      }),
    }),
    sendHashTx: builder.mutation<any, {address: string; boc: string}>({
      query: ({address, boc}) => ({
        url: 'article/ton-pay',
        method: 'POST',
        body: {address, boc},
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useMeMutation,
  useGetUserReferralsQuery,
  useGetUserReferralsAllLinesQuery,
  useGetInviteLinkMutation,
  useGetPaymentLinkMutation,
  useGetProductsQuery,
  useSendHashTxMutation,
} = userApiSlice;
