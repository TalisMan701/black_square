import React, {FC} from 'react';
import classes from './Preloader.module.scss';
import {PreloaderProps} from './Preloader.types';
import cx from 'classnames';
import {AnimatedText} from '~shared/components/AnimatedText';
import {Button} from '~shared/components/Button';
import {isDevMode} from '~shared/config/constants.ts';
import {useLaunchParams} from '@telegram-apps/sdk-react';
import {MatixWall} from '~shared/components/MatixWall';
import {AnimatedTextFramer} from '~shared/components/AnimatedTextFramer';

export const Preloader: FC<PreloaderProps> = ({className}) => {
  const token = useLaunchParams().initDataRaw;
  return (
    <div className={cx(className, classes.wrapper)}>
      <div className={classes.matrixWrapper}>
        <MatixWall />
      </div>
      <div className={classes.animatedTextWrapper}>
        <AnimatedTextFramer text={'Black'} />
        {/* <AnimatedText text={'Block'} type={'heading1'} loop />*/}
      </div>
      {isDevMode && (
        <Button
          size='xsmall'
          onClick={() => {
            navigator.clipboard.writeText(token ?? '').then(
              () => {
                alert('Content copied to clipboard');
                /* Resolved - text copied to clipboard successfully */
              },
              () => {
                alert('Failed to copy');
                /* Rejected - text failed to copy to the clipboard */
              },
            );
          }}
          className={classes.dataBtn}
        >
          <span>Данные</span>
        </Button>
      )}
    </div>
  );
};
