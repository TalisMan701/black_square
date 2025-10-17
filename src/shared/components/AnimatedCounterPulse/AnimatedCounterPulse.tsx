import React, {FC, useEffect, useState} from 'react';
import classes from './AnimatedCounterPulse.module.scss';
import {AnimatedCounterPulseProps} from './AnimatedCounterPulse.types';
import {useInterval} from './utils/useInterval.ts';
import cx from 'classnames';

export const AnimatedCounterPulse: FC<AnimatedCounterPulseProps> = ({
  animate = true,
  className,
  index = 0,
  intervalTime = 30,
  score = 0,
  handleEndTimer,
}) => {
  const [initialScore, setInitialScore] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [finalScore, setFinalScore] = useState<{
    score: number;
    increase: number;
  }>({score: 0, increase: 0});

  const getIncrease = () => {
    const diffScore = Math.abs(finalScore.score - initialScore);
    if (diffScore > 1000000) {
      return 10000;
    }
    if (diffScore > 100000) {
      return 2500;
    }
    if (diffScore > 10000) {
      return 250;
    }
    if (diffScore > 1000) {
      return 50;
    }
    if (diffScore > 200) {
      return 10;
    }
    if (diffScore > 50) {
      return 5;
    }
    if (diffScore > 20) {
      return 2;
    }
    if (diffScore % 1 !== 0) {
      if (diffScore <= 0.001) {
        return 0.0001;
      }
      if (diffScore <= 0.01) {
        return 0.001;
      }
      if (diffScore <= 0.1) {
        return 0.01;
      }
      if (diffScore <= 10) {
        return 0.1;
      }
    }
    return 1;
  };

  const getDirection = () => {
    if (finalScore.score > initialScore) {
      return 1;
    }
    return -1;
  };

  /**
   * Efecto que se ejecuta cuando el valor del score cambia
   * Se valida si es difernete al score actual que tiene el componente
   */
  useEffect(() => {
    if (score !== finalScore.score) {
      setFinalScore({score, increase: score > finalScore.score ? 1 : -1});

      if (animate) {
        setIsRunning(true);
      } else {
        setInitialScore(score);
      }
    }
  }, [animate, finalScore, score]);

  useInterval(
    () => {
      const newInitialScore = Number((initialScore + getIncrease() * getDirection()).toFixed(4));
      setInitialScore(newInitialScore);

      if (newInitialScore === finalScore.score) {
        setIsRunning(false);
        handleEndTimer && handleEndTimer(index);
      }
    },
    isRunning ? intervalTime : null,
  );

  return (
    <div className={cx(className, classes.value, isRunning && classes.isRunning)}>
      {initialScore}
    </div>
  );
};
