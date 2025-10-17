import React, {FC} from 'react';
import classes from './Navigation.module.scss';
import {NavigationProps} from './Navigation.types';
import cx from 'classnames';
import {Container} from '~shared/components/Container';
import {NavLink, useLocation} from 'react-router-dom';
import {HomeNavigationIcon} from '~shared/components/Icons/HomeNavigationIcon';
import {HomeNavigationActiveIcon} from '~shared/components/Icons/HomeNavigationActiveIcon';
import {FrensNavigationIcon} from '~shared/components/Icons/FrensNavigationIcon';
import {FrensNavigationActiveIcon} from '~shared/components/Icons/FrensNavigationActiveIcon';
import {WalletNavigationIcon} from '~shared/components/Icons/WalletNavigationIcon';
import {WalletNavigationActiveIcon} from '~shared/components/Icons/WalletNavigationActiveIcon';
import {TasksNavigationActiveIcon} from '~shared/components/Icons/TasksNavigationActiveIcon';

export const Navigation: FC<NavigationProps> = ({className}) => {
  const location = useLocation();

  if (location.pathname.includes('merge-dice-game')) {
    return null;
  }
  return (
    <nav className={cx(className, classes.wrapper)}>
      <Container delay={0}>
        <div className={classes.links}>
          <NavLink
            to={'/'}
            className={({isActive}) => cx(classes.link, isActive && classes['link--active'])}
          >
            <div className={classes.iconWrapper}>
              <HomeNavigationIcon />
              <div className={classes.iconActiveWrapper}>
                <HomeNavigationActiveIcon />
              </div>
            </div>
            <span className={classes.textLink}>Home</span>
          </NavLink>
          <NavLink
            to={'/frens'}
            className={({isActive}) => cx(classes.link, isActive && classes['link--active'])}
          >
            <div className={classes.iconWrapper}>
              <FrensNavigationIcon />
              <div className={classes.iconActiveWrapper}>
                <FrensNavigationActiveIcon />
              </div>
            </div>
            <span className={classes.textLink}>Frens</span>
          </NavLink>
          <NavLink
            to={'/tasks'}
            className={({isActive}) => cx(classes.link, isActive && classes['link--active'])}
          >
            <div className={classes.iconWrapper}>
              <TasksNavigationActiveIcon fill='#ffffffb2' />
              <div className={classes.iconActiveWrapper}>
                <TasksNavigationActiveIcon fill='#FFF' />
              </div>
            </div>
            <span className={classes.textLink}>Earn</span>
          </NavLink>
          <NavLink
            to={'/game-wallet'}
            className={({isActive}) => cx(classes.link, isActive && classes['link--active'])}
          >
            <div className={classes.iconWrapper}>
              <WalletNavigationIcon />
              <div className={classes.iconActiveWrapper}>
                <WalletNavigationActiveIcon />
              </div>
            </div>
            <span className={classes.textLink}>Wallet</span>
          </NavLink>
        </div>
      </Container>
    </nav>
  );
};
