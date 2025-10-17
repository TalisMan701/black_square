import React, {FC} from 'react';
import classes from './QuestComponent.module.scss';
import {QuestComponentProps} from './QuestComponent.types';
import cx from 'classnames';
import StarImage from '~shared/assets/images/tasks/star.png';
import TelegramImage from '~shared/assets/images/tasks/telegram.png';
import {Button} from '~shared/components/Button';
import {CheckIcon} from '~shared/components/Icons/CheckIcon';
import {useAppDispatch} from '~shared/hooks/reduxHooks.ts';
import {ClipLoader} from 'react-spinners';
import {addBalance} from '~shared/redux/reducers/Wallet/WalletSlice.ts';
import {useCompleteQuestsMutation} from '~shared/redux/reducers/Quests/QuestsApiSlice.ts';
import {setQuests} from '~shared/redux/reducers/Quests/QuestsSlice.ts';
import {toast} from 'react-toastify';
import {motion} from 'framer-motion';
import {useTranslation} from 'react-i18next';

export const QuestComponent: FC<QuestComponentProps> = ({className, component, questId}) => {
  const [isVisited, setIsVisited] = React.useState<boolean>(false);
  const [isTaken, setIsTaken] = React.useState<boolean>(false);

  const {t} = useTranslation();

  const [completeQuest, {isLoading: isLoadingComplete, error: errorComplete}] =
    useCompleteQuestsMutation();

  const dispatch = useAppDispatch();

  const handlerClickLink = () => {
    setTimeout(() => {
      setIsVisited(true);
    }, 500);
  };

  const handlerClick = () => {
    if (!isVisited) return;
    if (isTaken) return;
    completeQuest({questComponentId: component.id, questId})
      .unwrap()
      .then((response) => {
        if (response?.complete?.questComplete) {
          dispatch(setQuests(response.actual));
          dispatch(addBalance(response.complete.reward));
          toast.success(t('TaskPage.toasts.success'));
        } else if (response?.complete?.questComponentComplete) {
          dispatch(setQuests(response.actual));
          toast.success(t('TaskPage.toasts.successPart'));
        } else {
          toast.error(t('TaskPage.toasts.dontCompletedOrError'));
          setIsVisited(false);
        }
        setIsTaken(true);
      })
      .catch((e) => {
        toast.error(t('TaskPage.toasts.dontCompletedOrError'));
        setIsVisited(false);
        console.log(e);
      });
  };

  return (
    <motion.div
      initial={{x: 0}}
      animate={{x: 0}}
      exit={{x: '-150%'}}
      className={cx(classes.wrapper, className)}
    >
      <div className={classes.content}>
        <img
          src={component.isTelegramGroup ? TelegramImage : StarImage}
          alt='image'
          className={classes.img}
        />
        <h3 className={classes.title}>{component.description}</h3>
      </div>
      <div className={classes.btns}>
        {!isVisited ? (
          <Button
            onClick={handlerClickLink}
            className={classes.goToTaskBtn}
            size={'small'}
            variant={'secondary'}
            tag={'a'}
            href={component.targetUrl}
            target={'_blank'}
          >
            <span>{t('TaskPage.goToTask')}</span>
          </Button>
        ) : (
          <div className={classes.completedBtn}>
            <span>{t('TaskPage.completed')}</span>
            <CheckIcon />
          </div>
        )}
        <Button
          disabled={!isVisited || isTaken}
          className={classes.getTokensBtn}
          onClick={handlerClick}
          size={'small'}
        >
          {isLoadingComplete ? (
            <ClipLoader size={22} color={'#FFFFFF'} />
          ) : (
            <span>{isTaken ? t('TaskPage.completed') : t('TaskPage.check')}</span>
          )}
        </Button>
      </div>
    </motion.div>
  );
};
