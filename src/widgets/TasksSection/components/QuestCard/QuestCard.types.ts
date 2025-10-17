import {IQuestComponent} from '~shared/types/IQuest.ts';

export interface QuestCardProps {
  className?: string;
  title: string | null;
  backgroundImageUrl: string | null;
  id: number;
  count: number;
  questComponents: IQuestComponent[];
  refetch?: () => void;
  pointsReward?: number;
  isPremiumQuest: boolean;
}
