import React, {FC} from 'react';
import classes from './Card.module.scss';
import {CardProps} from './Card.types';
import cx from 'classnames';
import {motion} from 'framer-motion';

export const Card: FC<CardProps> = ({
  className,
  onClick,
  withAnimationTap = false,
  style,
  children,
  variant = 'primary',
}) => {
  return (
    <motion.div
      whileHover={withAnimationTap ? {scale: 1.05} : {}}
      whileTap={withAnimationTap ? {scale: 1.05} : {}}
      transition={{type: 'spring', stiffness: 400, damping: 10}}
      style={style}
      onClick={onClick}
      className={cx(className, classes.card, classes[`card-${variant}`])}
    >
      {children}
    </motion.div>
  );
};
