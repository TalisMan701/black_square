import React, {FC, useEffect, useRef, useState} from 'react';
import classes from './Indicator.module.scss';
import {IndicatorProps} from './Indicator.types';
import cx from 'classnames';
import {motion} from 'framer-motion';

export const Indicator: FC<IndicatorProps> = ({className, stage, setStage}) => {
  const [progress, setProgress] = useState<number>(0);
  const interval = useRef<number>(0);

  useEffect(() => {
    interval.current = window.setInterval(() => {
      setProgress((prev) => prev + (0.1 * 100) / 5);
    }, 100);

    return () => {
      setProgress(0);
      window.clearInterval(interval.current);
    };
  }, [stage]);

  useEffect(() => {
    if (progress >= 100 && stage !== 4) {
      setStage((prev) => prev + 1);
    }
  }, [progress]);

  return (
    <div className={cx(classes.wrapper, className)}>
      <div className={classes.item}>
        <motion.div
          className={classes.itemInner}
          initial={{width: 0}}
          animate={{width: `${Math.min(progress + 100 * (stage - 0), 100)}%`}}
        />
      </div>
      <div className={classes.item}>
        <motion.div
          className={classes.itemInner}
          initial={{width: 0}}
          animate={{width: `${Math.min(progress + 100 * (stage - 1), 100)}%`}}
        />
      </div>
      <div className={classes.item}>
        <motion.div
          className={classes.itemInner}
          initial={{width: 0}}
          animate={{width: `${Math.min(progress + 100 * (stage - 2), 100)}%`}}
        />
      </div>
      <div className={classes.item}>
        <motion.div
          className={classes.itemInner}
          initial={{width: 0}}
          animate={{width: `${Math.min(progress + 100 * (stage - 3), 100)}%`}}
        />
      </div>
      <div className={classes.item}>
        <motion.div
          className={classes.itemInner}
          initial={{width: 0}}
          animate={{width: `${Math.min(progress + 100 * (stage - 4), 100)}%`}}
        />
      </div>
    </div>
  );
};
