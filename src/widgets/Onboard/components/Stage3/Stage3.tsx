import React, {FC} from 'react';
import classes from './Stage3.module.scss';
import {Stage3Props} from './Stage3.types.ts';
import {motion} from 'framer-motion';
import {Square} from '~entities/Square';

export const Stage3: FC<Stage3Props> = ({className}) => {
  return (
    <>
      <motion.div
        key={'stage3-text1'}
        initial={{opacity: 0, x: -130}}
        animate={{opacity: 1, x: 0}}
        exit={{opacity: 0, x: -130}}
        transition={{delay: 0, duration: 0.5}}
        className={classes.textWrapper1}
      >
        <span className={classes.text1}>
          Only three <br /> reward <br />
        </span>
        <span className={classes.text2}> ONE STAGE - ONE CLAIM</span>
      </motion.div>
      <motion.div
        key={'stage3-block1'}
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{delay: 0.3, duration: 0.5}}
        className={classes.blockWrapper1}
      >
        <Square disabledTouch className={classes.block1} />
      </motion.div>
      <motion.div
        key={'stage3-text2'}
        initial={{opacity: 0, x: 130}}
        animate={{opacity: 1, x: 0}}
        exit={{opacity: 0, x: 130}}
        transition={{delay: 0.1, duration: 0.5}}
        className={classes.textWrapper2}
      >
        <span className={classes.text1}>
          500 stars <br /> and nothing <br /> more <br />
        </span>
        <span className={classes.text2}>ONE STAGE - 500 STARS</span>
      </motion.div>
    </>
  );
};
