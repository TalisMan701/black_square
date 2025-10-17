import React, {FC} from 'react';
import classes from './Stage4.module.scss';
import {Stage4Props} from './Stage4.types.ts';
import {motion} from 'framer-motion';
import {Square} from '~entities/Square';

export const Stage4: FC<Stage4Props> = ({className}) => {
  return (
    <>
      <motion.div
        key={'stage4-text1'}
        initial={{opacity: 0, y: -130}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -130}}
        transition={{delay: 0, duration: 0.5}}
        className={classes.textWrapper1}
      >
        <span className={classes.text1}>
          No <br /> donation. <br /> Just a claim. <br />
        </span>
        <span className={classes.text2}>ONLY 500 STARS</span>
      </motion.div>
      <motion.div
        key={'stage4-block1'}
        initial={{opacity: 0, x: -145}}
        animate={{opacity: 1, x: 0}}
        exit={{opacity: 0, x: -145}}
        transition={{delay: 0, duration: 0.5}}
        className={classes.blockWrapper1}
      >
        <Square disabledTouch className={classes.block1} />
      </motion.div>
      <motion.div
        key={'stage4-text2'}
        initial={{opacity: 0, y: 130}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: 130}}
        transition={{delay: 0.1, duration: 0.5}}
        className={classes.textWrapper2}
      >
        <span className={classes.text1}>
          No <br /> influencers. <br /> No <br /> leaderboard. <br />
        </span>
        <span className={classes.text2}>ONE REWARD FOR EVERYONE</span>
      </motion.div>
      <motion.div
        key={'stage4-block2'}
        initial={{opacity: 0, x: 145}}
        animate={{opacity: 1, x: 0}}
        exit={{opacity: 0, x: 145}}
        transition={{delay: 0.2, duration: 0.5}}
        className={classes.blockWrapper2}
      >
        <Square disabledTouch className={classes.block2} />
      </motion.div>
    </>
  );
};
