import React, {FC} from 'react';

import cx from 'classnames';

import classes from './Container.module.scss';
import {ContainerProps} from './Container.types.ts';

import {motion, AnimatePresence} from 'framer-motion';

export const Container: FC<ContainerProps> = ({children, className, delay = 0.25}) => (
  <AnimatePresence>
    <motion.div
      initial={{opacity: 0, y: 15}}
      animate={{opacity: 1, y: 0}}
      exit={{opacity: 0, y: 15}}
      transition={{delay: delay}}
      className={cx(classes.container, className)}
    >
      {children}
    </motion.div>
  </AnimatePresence>
);
