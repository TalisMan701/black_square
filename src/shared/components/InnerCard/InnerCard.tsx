import React, {FC} from 'react';
import classes from './InnerCard.module.scss';
import {InnerCardProps} from './InnerCard.types';
import cx from 'classnames';

export const InnerCard: FC<InnerCardProps> = ({className, children}) => {
  return <div className={cx(className, classes.wrapper)}>{children}</div>;
};
