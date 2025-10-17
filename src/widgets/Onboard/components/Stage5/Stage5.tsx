import React, {FC} from 'react';
import classes from './Stage5.module.scss';
import {Stage5Props} from './Stage5.types.ts';
import {motion} from 'framer-motion';
import {Square} from '~entities/Square';
import Typewriter from 'typewriter-effect';
import cx from 'classnames';

export const Stage5: FC<Stage5Props> = ({className}) => {
  return (
    <>
      <motion.div
        key={'stage5-block1'}
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{delay: 0, duration: 0.5}}
        className={classes.blockWrapper1}
      >
        <Square disabledTouch className={classes.block1} />
      </motion.div>
      <motion.div
        key={'stage5-text1'}
        initial={{opacity: 0}}
        animate={{opacity: 1}}
        exit={{opacity: 0}}
        transition={{delay: 0.2, duration: 0.5}}
        className={classes.textWrapper1}
      >
        <Typewriter
          options={{
            wrapperClassName: classes.text1,
            cursorClassName: cx(classes.text1, 'Typewriter__cursor'),
            delay: 35,
          }}
          onInit={(typewriter) => {
            typewriter
              .typeString(`${''}Don't waste your device's resources. <br/>`)
              .pauseFor(400)
              .typeString(`${''}Don't waste your time. <br/>`)
              .pauseFor(400)
              .typeString(`${''}Don't wait. <br/>`)
              .pauseFor(400)
              .typeString(`${''}Don't look at the screen. <br/>`)
              .pauseFor(400)
              .typeString(`${''}Don't click. <br/>`)
              .pauseFor(400)
              .typeString(`${''}Don't blink. <br/>`)
              .pauseFor(400)
              .typeString(`${''}Just take the reward. <br/>`)
              .pauseFor(400)
              .typeString(`${''}<span style="color: #99c1da;">And everything.</span> <br/>`)
              .pauseFor(400)
              .typeString(`${''}<span style="font-size: 0.5em">THIS IS THE SQUARE!</span> <br/>`)
              .start();
          }}
        />
      </motion.div>
    </>
  );
};
