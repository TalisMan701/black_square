import {IQuest} from '~shared/types/IQuest.ts';

export interface IResponseCompleteQuest {
  actual: IQuest[];
  complete: ICompleteQuest;
}

interface ICompleteQuest {
  questComplete: boolean;
  questComponentComplete: boolean;
  reward: number;
  pointsReward?: number;
}
