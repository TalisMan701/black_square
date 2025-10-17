import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {IQuest} from '~shared/types/IQuest.ts';

interface GuildState {
  quests: IQuest[];
}

const initialState: GuildState = {
  quests: [],
};

export const questsSlice = createSlice({
  name: 'quests',
  initialState,
  reducers: {
    setQuests(state, {payload}: PayloadAction<IQuest[]>) {
      state.quests = payload;
    },
  },
});

export const {setQuests} = questsSlice.actions;
