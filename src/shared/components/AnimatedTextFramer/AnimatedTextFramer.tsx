import React, {FC, useEffect, useRef} from 'react';
import classes from './AnimatedTextFramer.module.scss';
import {AnimatedTextFramerProps} from './AnimatedTextFramer.types';
import {motion, useAnimation} from 'framer-motion';
import cx from 'classnames';

const pullupVariant = {
  hidden: {y: 10, opacity: 0},
  visible: {y: 0, opacity: 1},
};

export const AnimatedTextFramer: FC<AnimatedTextFramerProps> = ({className, text}) => {
  const splittedText = text.split('');

  return (
    <div className={classes.wrapper}>
      {splittedText.map((current, i) => (
        <motion.div
          key={i}
          animate={{
            y: [10, 0, 0, 10],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 1,
            ease: 'easeInOut',
            delay: i * 0.1,
            repeat: Infinity,
            repeatDelay: 1,
          }}
          className={cx(classes.text, className)}
        >
          {current == ' ' ? <span>&nbsp;</span> : current}
        </motion.div>
      ))}
    </div>
  );
};
