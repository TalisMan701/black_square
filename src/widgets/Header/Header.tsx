import React, {FC, useTransition} from 'react';
import classes from './Header.module.scss';
import {HeaderProps} from './Header.types';
import cx from 'classnames';
import {Container} from '~shared/components/Container';
import {
  selectCurrentUser,
} from '~shared/redux/reducers/UserReducer/UserSelectors.ts';
import {useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {getUserName} from '~shared/utils/getUserName.ts';
import {Button} from '~shared/components/Button';
import {useNavigate} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {useInitData} from '@telegram-apps/sdk-react';

export const Header: FC<HeaderProps> = ({className}) => {
  const user = useAppSelector(selectCurrentUser);
  const initDataTG = useInitData();

  const {t} = useTranslation();

  const natigate = useNavigate();

  if (!user) return null;
  return (
    <header className={cx(className, classes.wrapper)}>
      <Container className={classes.container} delay={0}>
        <div>Header</div>
      </Container>
    </header>
  );
};
