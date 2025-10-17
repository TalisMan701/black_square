import React, {FC} from 'react';
import classes from './NoTaskCard.module.scss';
import {NoTaskCardProps} from './NoTaskCard.types';
import cx from 'classnames';
import {Card} from '~shared/components/Card';
import {useTranslation} from 'react-i18next';

export const NoTaskCard: FC<NoTaskCardProps> = ({className}) => {
  const {t} = useTranslation();
  return (
    <div className={cx(className, classes.wrapper)}>
      <h2 className={classes.title}>No task</h2>
    </div>
  );
};
