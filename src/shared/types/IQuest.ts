export interface IQuest {
  id: number;
  backgroundImageUrl: string | null;
  description: string | null;
  questComponent: IQuestComponent[];
  pointsReward?: number;
  reward: number;
  isPremium: boolean;
}

export interface IQuestComponent {
  id: number;
  questId: number;
  description: string;
  isTelegramGroup: boolean;
  targetUrl: string;
  createdAt: string;
  updatedAt: string;
}
