import React, {FC, useMemo} from 'react';
import classes from './QuestCard.module.scss';
import {QuestCardProps} from './QuestCard.types';
import cx from 'classnames';
import {useTranslation} from 'react-i18next';
import {ClipLoader} from 'react-spinners';
import {Button} from '~shared/components/Button';
import DefaultJPG from '~shared/assets/images/empty.jpg';
import {useCompleteQuestsMutation} from '~shared/redux/reducers/Quests/QuestsApiSlice';
import {useAppDispatch} from '~shared/hooks/reduxHooks';
import {setQuests} from '~shared/redux/reducers/Quests/QuestsSlice';
import {addBalance} from '~shared/redux/reducers/Wallet/WalletSlice';

export const QuestCard: FC<QuestCardProps> = ({
  className,
  questComponents,
  title,
  id,
  refetch,
  backgroundImageUrl,
  count,
  pointsReward,
  isPremiumQuest,
}) => {
  const {t} = useTranslation();

  const [completeQuest, {isLoading: isLoadingComplete, error: errorComplete}] =
    useCompleteQuestsMutation();

  const [isVisited, setIsVisited] = React.useState<boolean>(false);
  const [isTaken, setIsTaken] = React.useState<boolean>(false);

  const dispatch = useAppDispatch();

  const component = useMemo(() => {
    if (!questComponents.length) return null;
    return questComponents[0];
  }, [questComponents]);

  const handlerClickLink = () => {
    setTimeout(() => {
      setIsVisited(true);
    }, 500);
  };

  const handleClickQuest = () => {
    if (!isVisited) return;
    if (isTaken) return;
    if (!component) return;
    completeQuest({questComponentId: component.id, questId: id})
      .unwrap()
      .then((response) => {
        if (response?.complete?.questComplete) {
          dispatch(setQuests(response.actual));
          dispatch(addBalance(response.complete.reward));
        } else if (response?.complete?.questComponentComplete) {
          dispatch(setQuests(response.actual));
        } else {
          setIsVisited(false);
        }
        setIsTaken(true);
      })
      .catch((e) => {
        setIsVisited(false);
      });
  };

  const handleClick = () => {
    if (!isVisited) {
      handlerClickLink();
      return;
    }
    handleClickQuest();
  };

  const getTextBtn = () => {
    if (isTaken) return 'Completed';
    if (isVisited) return 'Check';
    return 'Start';
  };

  return (
    <div className={classes.wrapper}>
      <img src={backgroundImageUrl || DefaultJPG} alt={title || ''} className={classes.img} />
      <div className={classes.content}>
        <div className={classes.info}>
          <p className={classes.title}>{title}</p>
          <p className={classes.price}>+ {count} $BLCK</p>
        </div>
        <Button
          onClick={handleClick}
          className={cx(classes.btn)}
          size={'xsmall'}
          withoutDiffTime
          disabled={isTaken || isLoadingComplete || !component}
          tag={!isVisited ? 'a' : 'button'}
          href={component?.targetUrl || ''}
          target={'_blank'}
        >
          {isLoadingComplete ? (
            <ClipLoader size={20} color={'#FFFFFF'} />
          ) : (
            <span>{getTextBtn()}</span>
          )}
        </Button>
      </div>
    </div>
  );
};
