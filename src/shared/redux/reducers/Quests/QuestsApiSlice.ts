import {apiSlice} from '~shared/api/apiSlice.ts';
import {IQuest} from '~shared/types/IQuest.ts';
import {IResponseCompleteQuest} from '~shared/types/IResponseCompleteQuest.ts';

export const questsApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getQuests: builder.mutation<IQuest[], void>({
      query: () => ({
        url: 'quest/actual',
        method: 'GET',
      }),
    }),
    completeQuests: builder.mutation<
      IResponseCompleteQuest,
      {questComponentId: number; questId: number}
    >({
      query: ({questComponentId, questId}) => ({
        url: 'quest/complete',
        method: 'POST',
        body: {questComponentId, questId},
      }),
    }),
  }),
});

export const {useGetQuestsMutation, useCompleteQuestsMutation} = questsApiSlice;
