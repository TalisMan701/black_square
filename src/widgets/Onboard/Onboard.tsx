import React, {FC, useEffect, useState} from 'react';
import classes from './Onboard.module.scss';
import {OnboardProps} from './Onboard.types';
import cx from 'classnames';
import {MatixWall} from '~shared/components/MatixWall';
import BGJpg from './assets/images/bg.jpg';
import {AnimatePresence} from 'framer-motion';
import {Stage1} from '~widgets/Onboard/components/Stage1';
import {Stage2} from '~widgets/Onboard/components/Stage2';
import {Stage3} from '~widgets/Onboard/components/Stage3';
import {Stage4} from '~widgets/Onboard/components/Stage4';
import {Stage5} from '~widgets/Onboard/components/Stage5';
import {useAppDispatch} from '~shared/hooks/reduxHooks.ts';
import {setOnboarding} from '~shared/redux/reducers/SettingsReducer/SettingsSlice.ts';
import {Preloader} from '~widgets/Preloader';
import {Indicator} from '~widgets/Onboard/components/Indicator';

const countStages = 5;

export const Onboard: FC<OnboardProps> = ({className}) => {
  const [isLoadingBg, setIsLoadingBg] = useState<boolean>(true);
  const [stage, setStage] = useState<number>(0);

  const dispatch = useAppDispatch();

  const handleClick = () => {
    if (countStages - 1 === stage) {
      dispatch(setOnboarding(true));
      return;
    }
    setStage((prev) => prev + 1);
  };

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      setIsLoadingBg(false);
    };
    image.src = BGJpg;
  }, []);

  if (isLoadingBg) return <Preloader />;

  return (
    <div className={cx(classes.wrapper, className)} onClick={handleClick}>
      <div className={classes.matrixWrapper}>
        <MatixWall />
      </div>
      <div
        className={classes.bg}
        style={{
          backgroundImage: `url(${BGJpg})`,
          backgroundPositionX: `${(100 / countStages) * stage}%`,
        }}
      />
      <Indicator stage={stage} setStage={setStage} />
      <div className={classes.content}>
        <AnimatePresence mode={'wait'}>
          {stage === 0 && React.cloneElement(<Stage1 />, {key: 'stage1'})}
          {stage === 1 && React.cloneElement(<Stage2 />, {key: 'stage2'})}
          {stage === 2 && React.cloneElement(<Stage3 />, {key: 'stage3'})}
          {stage === 3 && React.cloneElement(<Stage4 />, {key: 'stage4'})}
          {stage === 4 && React.cloneElement(<Stage5 />, {key: 'stage5'})}
        </AnimatePresence>
      </div>
    </div>
  );
};
