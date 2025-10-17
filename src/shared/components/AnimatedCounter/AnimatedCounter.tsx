import React, {FC, useEffect, useRef} from 'react';
import classes from './AnimatedCounter.module.scss';
import {AnimatedCounterProps} from './AnimatedCounter.types';
import {useMotionValue, useSpring} from 'framer-motion';
import cx from 'classnames';
import {convertPriceToString} from '~shared/utils/convertPriceToString.ts';

export const AnimatedCounter: FC<AnimatedCounterProps> = ({
  className,
  isFast,
  direction = 'up',
  value,
  initialValue = 0,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(direction === 'down' ? value : initialValue);
  const springValue = useSpring(motionValue, {
    damping: isFast ? 40 : 75,
    stiffness: isFast ? 100 : 75,
  });

  useEffect(() => {
    motionValue.set(direction === 'down' ? initialValue : value);
  }, [motionValue, value]);

  useEffect(() => {
    if (value === initialValue) {
      if (ref.current) {
        ref.current.innerText = convertPriceToString(value, true);
      }
    }
    springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.innerText = convertPriceToString(latest, true);
      }
    });
  }, []);

  return <span className={cx(className, classes.counter)} ref={ref} />;
};
