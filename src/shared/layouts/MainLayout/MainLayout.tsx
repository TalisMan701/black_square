import React, {FC, useEffect, useLayoutEffect, useState} from 'react';
import classes from './MainLayout.module.scss';
import {MainLayoutProps} from './MainLayout.types';
import cx from 'classnames';
import {Outlet, useLocation} from 'react-router-dom';
import {Navigation} from '~widgets/Navigation';
import {isMobile, isTablet} from 'mobile-device-detect';
import {Preloader} from '~widgets/Preloader';
import {useGetInitialData} from '~shared/hooks/withAPI/useGetInitialData.ts';
import {useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {
  selectCurrentUser,
  selectShakeDuration,
  selectShakeToggled,
} from '~shared/redux/reducers/UserReducer/UserSelectors.ts';
import {BadServerSection} from '~widgets/BadServerSection';
import {PlsUseMobileSection} from '~widgets/PlsUseMobileSection';
import {InviteFriendSheet} from '~shared/components/InviteFriendSheet';
import {postEvent, useClosingBehavior, useMiniApp, useViewport} from '@telegram-apps/sdk-react';
import {isDevMode, isLocalMode, shakeAnimation} from '~shared/config/constants.ts';
import {motion} from 'framer-motion';
import {MatixWall} from '~shared/components/MatixWall';
import {Onboard} from '~widgets/Onboard';
import {selectOnboarding} from '~shared/redux/reducers/SettingsReducer/SettingsSelectors.ts';

export const MainLayout: FC<MainLayoutProps> = ({className}) => {
  /* const viewport = useViewport();*/
  const {isLoading, isFailed, isSuccess, error, isNoRegisteredUser} = useGetInitialData();
  const [isLoadingLocal, setIsLoadingLocal] = useState<boolean>(true);
  const user = useAppSelector(selectCurrentUser);
  const shakeToggled = useAppSelector(selectShakeToggled);
  const shakeDuration = useAppSelector(selectShakeDuration);
  const tg = useMiniApp();
  const location = useLocation();
  const closingBehaviour = useClosingBehavior();

  const onboarding = useAppSelector(selectOnboarding);

  const [rendered, setIsRendered] = useState(false);
  const [shaking, setIsShaking] = useState(false);

  useEffect(() => {
    if (rendered && !shaking) {
      setIsShaking(true);
      setTimeout(() => {
        setIsShaking(false);
      }, shakeDuration);
    } else {
      setIsRendered(true);
    }
  }, [shakeToggled]);

  useEffect(() => {
    setTimeout(() => {
      setIsLoadingLocal(false);
    }, 2500);
    const setVH = () => {
      const vh = window.innerHeight * 0.01;
      const vw = window.innerWidth * 0.01;
      document?.documentElement.style.setProperty('--vh', `${vh}px`);
      document?.documentElement.style.setProperty('--vw', `${vw}px`);
    };
    setVH();
    window.addEventListener('resize', setVH);
    window.scrollTo(0, 0);

    return () => {
      window.removeEventListener('resize', setVH);
    };
  }, []);

  console.log('isDevMode', isDevMode);
  console.log('isLocalMode', isLocalMode);

  useLayoutEffect(
    () => {
      /* if (viewport && !viewport.isExpanded) viewport.expand();
      closingBehaviour.enableConfirmation(); */
      postEvent('web_app_expand');
      postEvent('web_app_setup_closing_behavior', {need_confirmation: true});
    },
    [
      /* viewport */
    ],
  );

  useEffect(() => {
    const overflow = 100;
    function setupDocument(enable: boolean) {
      if (enable) {
        document.documentElement.classList.add('tgMiniApps');
        document.body.style.marginTop = `${overflow}px`;
        document.body.style.height = window.innerHeight + overflow + 'px';
        document.body.style.paddingBottom = `${overflow}px`;
        window.scrollTo(0, overflow);
      } else {
        document.documentElement.classList.remove('tgMiniApps');
        document.body.style.removeProperty('marginTop');
        document.body.style.removeProperty('height');
        document.body.style.removeProperty('paddingBottom');
        window.scrollTo(0, 0);
      }
    }
    setupDocument(true);

    const onScroll = () => {
      const scrollableEl = document.getElementById('app-scrollable');
      if (window.scrollY < overflow) {
        window.scrollTo(0, overflow);
        if (scrollableEl) {
          scrollableEl.scrollTo(0, 0);
        }
      }
    };
    window.addEventListener('scroll', onScroll, {passive: true});

    /* setTimeout(() => {
      window.TMAds?.hide();
      setIsLoadingLocal(false);
    }, 4000);*/

    // authorize here

    return () => {
      setupDocument(false);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // if (!(isMobile || isTablet) && !isDevMode) {
  //   return <PlsUseMobileSection className={cx(className, classes.container, classes.desktop)} />;
  // }

  if ((isLoading || isLoadingLocal) && !isNoRegisteredUser) return <Preloader />;

  if (isFailed && !isDevMode) {
    return (
      <BadServerSection
        error={error}
        isNoRegisteredUser={isNoRegisteredUser}
        className={cx(className, classes.container, classes.desktop)}
      />
    );
  }

  if (!onboarding) return <Onboard />;

  return (
    <motion.div
      id='app-scrollable'
      className={cx(className, classes.container, shaking && classes.filter)}
      animate={shaking ? 'shake' : ''}
      variants={shakeAnimation}
    >
      <div className={classes.matrixWrapper}>
        <MatixWall />
      </div>
      <div className={classes.content}>
        <Outlet />
      </div>
      <Navigation />
      <InviteFriendSheet />
    </motion.div>
  );
};
