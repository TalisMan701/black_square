import React, {FC} from 'react';
import classes from './PlsUseMobileSection.module.scss';
import {PlsUseMobileSectionProps} from './PlsUseMobileSection.types';
import cx from 'classnames';
import {ParticlesContainerMemo} from '~shared/components/ParticlesContainer';
import {useTranslation} from 'react-i18next';
import {MatixWall} from '~shared/components/MatixWall';

export const PlsUseMobileSection: FC<PlsUseMobileSectionProps> = ({className}) => {
  const {t} = useTranslation();
  return (
    <div className={cx(className, classes.wrapper)}>
      <div className={classes.matrixWrapper}>
        <MatixWall />
      </div>
      <div className={classes.content}>
        <h2>Please use mobile app!</h2>
      </div>
    </div>
  );
};
