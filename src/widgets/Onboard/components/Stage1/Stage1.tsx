import React, {FC} from 'react';
import classes from './Stage1.module.scss';
import {Stage1Props} from './Stage1.types';
import {motion} from 'framer-motion';
import {Square} from '~entities/Square';

export const Stage1: FC<Stage1Props> = ({className}) => {
  return (
    <>
      <motion.div
        key={'stage1-text1'}
        initial={{opacity: 0, x: -130}}
        animate={{opacity: 1, x: 0}}
        exit={{opacity: 0, x: -130}}
        transition={{delay: 0, duration: 0.5}}
        className={classes.textWrapper1}
      >
        <span className={classes.text1}>
          Road <br /> map. <br />
        </span>
        <span className={classes.text2}>PROBABLY NOTHING</span>
      </motion.div>
      <motion.div
        key={'stage1-block1'}
        initial={{opacity: 0, y: -115}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: -115}}
        transition={{delay: 0, duration: 0.5}}
        className={classes.blockWrapper1}
      >
        <Square disabledTouch className={classes.block1} />
      </motion.div>
      <motion.div
        key={'stage1-text2'}
        initial={{opacity: 0, x: 130}}
        animate={{opacity: 1, x: 0}}
        exit={{opacity: 0, x: 130}}
        transition={{delay: 0.1, duration: 0.5}}
        className={classes.textWrapper2}
      >
        <span className={classes.text1}>
          The first <br /> stage. <br />
        </span>
        <span className={classes.text2}>DECEMBER 2024</span>
      </motion.div>
      <motion.div
        key={'stage1-block2'}
        initial={{opacity: 0, y: 115}}
        animate={{opacity: 1, y: 0}}
        exit={{opacity: 0, y: 115}}
        transition={{delay: 0.2, duration: 0.5}}
        className={classes.blockWrapper2}
      >
        <Square disabledTouch className={classes.block2} />
      </motion.div>
    </>
  );
};
