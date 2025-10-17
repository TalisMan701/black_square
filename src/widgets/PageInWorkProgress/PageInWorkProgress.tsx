import React, {FC} from 'react';
import classes from './PageInWorkProgress.module.scss';
import {PageInWorkProgressProps} from './PageInWorkProgress.types';
import {useTranslation} from 'react-i18next';
import cx from 'classnames';
import {SectionWithBG} from '~shared/components/SectionWithBG';

export const PageInWorkProgress: FC<PageInWorkProgressProps> = ({className}) => {
  const {t} = useTranslation();
  return (
    <SectionWithBG
      className={cx(className, classes.wrapper)}
      classNameContainer={classes.container}
    >
      <h2>{t('WaitSection')}</h2>
    </SectionWithBG>
  );
};
