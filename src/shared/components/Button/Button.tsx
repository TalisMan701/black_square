import React, {FC, ReactElement, useEffect, useState} from 'react';
import classes from './Button.module.scss';
import {ButtonProps, IButtonProps, ILinkProps} from './Button.types';
import cx from 'classnames';
import {Link} from 'react-router-dom';
import {motion, MotionProps} from 'framer-motion';
import {useInterval} from '~shared/hooks/useInterval.ts';
import {millisecondsToMinutesAndSecondsAndHours} from '~shared/utils/millisecondsToMinutesAndSeconds.ts';

const ButtonLocal: FC<ButtonProps> = ({
  className,
  tag = 'button',
  variant = 'primary',
  size = 'large',
  children,
  ...props
}): ReactElement => {
  const classNames = cx(
    classes.button,
    classes[`button--variant-${variant}`],
    classes[`button--size-${size}`],
    className,
  );
  if (tag === 'a') {
    const {href, ...rest} = props as ILinkProps;
    return (
      <a className={classNames} href={href} {...rest}>
        {children}
      </a>
    );
  }

  if (tag === 'link') {
    const {href = '', ...rest} = props as ILinkProps;
    return (
      <Link className={classNames} to={href} {...rest}>
        {children}
      </Link>
    );
  }

  const {
    customRef,
    disabled,
    onClick,
    diffTimeToClick = 10,
    withoutDiffTime = false,
    ...rest
  } = props as IButtonProps & MotionProps;

  const [timeToStart, setTimeToStart] = useState<number>(1716254800);
  const [diffTimeToStart, setDiffTimeToStart] = useState<number>(timeToStart - Date.now() / 1000);

  useInterval(
    () => {
      setDiffTimeToStart(timeToStart - Date.now() / 1000);
    },
    () => {
      console.log('STOP');
    },
    1000,
    [diffTimeToStart],
    diffTimeToStart <= 0,
  );

  const onClickLocal = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) {
      if (disabled) return;
      if (!withoutDiffTime) {
        setDiffTimeToStart(diffTimeToClick);
        setTimeToStart(Date.now() / 1000 + diffTimeToClick);
      }
      onClick(event);
    }
  };

  return (
    <motion.button
      whileHover={{scale: 1.05}}
      whileTap={{scale: 1.05}}
      transition={{type: 'spring', stiffness: 400, damping: 10}}
      className={classNames}
      disabled={disabled || diffTimeToStart > 0}
      onClick={onClickLocal}
      ref={customRef}
      {...rest}
    >
      <>
        {!disabled && diffTimeToStart > 0 ? (
          <p className={classes.diffTime}>
            {millisecondsToMinutesAndSecondsAndHours(diffTimeToStart * 1000)}
          </p>
        ) : (
          children
        )}
      </>
    </motion.button>
  );
};

export const Button = React.memo(ButtonLocal);
