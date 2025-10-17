import {IQuestComponent} from '~shared/types/IQuest.ts';

export interface QuestComponentProps {
  className?: string;
  component: IQuestComponent;
  questId: number;
}
