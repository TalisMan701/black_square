import React, {FC} from 'react';
import classes from './Stage2.module.scss';
import {Stage2Props} from './Stage2.types.ts';
import {motion} from 'framer-motion';
import {Square} from '~entities/Square';

export const Stage2: FC<Stage2Props> = ({className}) => {
  return (
    <>
      <motion.div
        key={'stage2-text1'}
        initial={{opacity: 0, y: -130}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -130}}
        transition={{delay: 0, duration: 0.5}}
        className={classes.textWrapper1}
      >
        <span className={classes.text1}>
          Not <br /> ecosystem <br />
        </span>
        <span className={classes.text2}>MEME OR ART.</span>
      </motion.div>
      <motion.div
        key={'stage2-block1'}
        initial={{opacity: 0, x: 145}}
        animate={{opacity: 1, x: 0}}
        exit={{opacity: 0, x: 145}}
        transition={{delay: 0, duration: 0.5}}
        className={classes.blockWrapper1}
      >
        <Square disabledTouch className={classes.block1} />
      </motion.div>
      <motion.div
        key={'stage2-text2'}
        initial={{opacity: 0, y: 130}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: 130}}
        transition={{delay: 0.1, duration: 0.5}}
        className={classes.textWrapper2}
      >
        <span className={classes.text1}>
          Not <br /> miner <br />
        </span>
        <span className={classes.text2}>NOT CLICKER</span>
      </motion.div>
      <motion.div
        key={'stage2-block2'}
        initial={{opacity: 0, x: -145}}
        animate={{opacity: 1, x: 0}}
        exit={{opacity: 0, x: -145}}
        transition={{delay: 0.2, duration: 0.5}}
        className={classes.blockWrapper2}
      >
        <Square disabledTouch className={classes.block2} />
      </motion.div>
    </>
  );
};
