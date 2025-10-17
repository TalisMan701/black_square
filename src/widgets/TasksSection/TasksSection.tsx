import React, {FC, useEffect, useState} from 'react';
import classes from './TasksSection.module.scss';
import {TasksSectionProps} from './TasksSection.types.ts';
import cx from 'classnames';
import {useAppDispatch, useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {useGetQuestsMutation} from '~shared/redux/reducers/Quests/QuestsApiSlice.ts';
import {selectCurrentQuests} from '~shared/redux/reducers/Quests/QuestsSelectors.ts';
import {setQuests} from '~shared/redux/reducers/Quests/QuestsSlice.ts';
import Skeleton from 'react-loading-skeleton';
import {NoTaskCard} from './components/NoTaskCard';
import {QuestCard} from './components/QuestCard';

export const TasksSection: FC<TasksSectionProps> = ({className}) => {
  const [isLoadingLocal, setIsLoadingLocal] = useState<boolean>(true);
  const [getQuests, {isLoading: isLoadingGetQuests}] = useGetQuestsMutation();

  const quests = useAppSelector(selectCurrentQuests);

  const dispatch = useAppDispatch();

  useEffect(() => {
    setIsLoadingLocal(true);
    getQuests()
      .unwrap()
      .then((response) => {
        dispatch(setQuests(response));
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setIsLoadingLocal(false);
      });
  }, []);

  const isLoading = isLoadingGetQuests || isLoadingLocal;

  if (isLoading) {
    return (
      <div className={classes.wrapper}>
        <h2 className={classes.title}>Earn</h2>
        <Skeleton style={{marginBottom: 4, borderRadius: 8}} height={60} width={'100%'} count={3} />
      </div>
    );
  }

  return (
    <div className={classes.wrapper}>
      <h2 className={classes.title}>Earn</h2>

      <div className={classes.quests}>
        {quests.length > 0 ? (
          <>
            {quests.map((quest) => (
              <QuestCard
                key={quest.id}
                id={quest.id}
                title={quest.description}
                count={quest.reward}
                questComponents={quest.questComponent}
                backgroundImageUrl={quest.backgroundImageUrl}
                pointsReward={quest.pointsReward}
                isPremiumQuest={quest.isPremium}
              />
            ))}
          </>
        ) : (
          <NoTaskCard />
        )}
      </div>
      <div id='for-traffy' />
    </div>
  );
};
