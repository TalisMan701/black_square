import React, {FC, useEffect} from 'react';
import classes from './BadServerSection.module.scss';
import {BadServerSectionProps} from './BadServerSection.types';
import cx from 'classnames';
import {ParticlesContainerMemo} from '~shared/components/ParticlesContainer';
import {Button} from '~shared/components/Button';
import {isDevMode} from '~shared/config/constants.ts';
import {useTranslation} from 'react-i18next';
import * as Sentry from '@sentry/browser';
import {useInitData, useLaunchParams} from '@telegram-apps/sdk-react';
import {MatixWall} from '~shared/components/MatixWall';

class BadServerError extends Error {
  constructor(message: string) {
    super(message); // (1)
    this.name = 'BadServerError'; // (2)
  }
}

export const BadServerSection: FC<BadServerSectionProps> = ({
  className,
  error,
  isNoRegisteredUser,
}) => {
  const initData = useInitData();
  const token = useLaunchParams().initDataRaw;
  const {t} = useTranslation();

  useEffect(() => {
    if (initData) {
      Sentry.captureException(
        new BadServerError(
          `${initData.chat?.id}:${initData.user?.firstName}:${initData.user?.lastName}:${initData.user?.username}:${JSON.stringify(error)}`,
        ),
      );
    } else {
      Sentry.captureException(new BadServerError('no-user:' + JSON.stringify(error)));
    }
  }, [error]);

  return (
    <div className={cx(className, classes.wrapper)}>
      <div className={classes.matrixWrapper}>
        <MatixWall />
      </div>
      <div className={classes.content}>
        {isNoRegisteredUser ? (
          <h2>You were not registered, please type the command /start again in the bot.</h2>
        ) : (
          <h2>The server is temporarily unavailable! Everything will be back soon!</h2>
        )}

        {isDevMode && (
          <>
            <span>{JSON.stringify(error)}</span>
            <span>{JSON.stringify(error?.status)}</span>
            <span>{JSON.stringify(error?.data?.messgae)}</span>
            <span>{JSON.stringify(error?.data?.message)}</span>
            <span>{JSON.stringify(error?.message)}</span>
            <span>{JSON.stringify(error?.data)}</span>
            <Button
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
              className={classes.inviteFriendBtn}
              size={'medium'}
            >
              <span>{t('BadServerPage.btn')}</span>
            </Button>
          </>
        )}
      </div>
    </div>
  );
};
