import {RootState} from '~shared/redux/redux-store';

export const selectCurrentQuests = (state: RootState) => state.quests.quests;
