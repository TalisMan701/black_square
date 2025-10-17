import React, {lazy, Suspense, useEffect} from 'react';
import {BrowserRouter, Navigate, Route, Routes} from 'react-router-dom';
import {Main} from '~pages/Main';
import {MainLayout} from '~shared/layouts/MainLayout';
import {Preloader} from '~widgets/Preloader';
import {
  bindMiniAppCSSVars,
  bindThemeParamsCSSVars,
  bindViewportCSSVars,
  useInitData,
  useMiniApp,
  useThemeParams,
  useViewport,
} from '@telegram-apps/sdk-react';
import {isDevMode, isLocalMode, whiteListIDs} from '~shared/config/constants.ts';
import {Frens} from '~pages/Frens';
import {WalletSection} from '~widgets/WalletSection';
import {Wallet} from '~pages/Wallet';
import {Tasks} from '~pages/Tasks';

function App() {
  const miniApp = useMiniApp();
  const themeParams = useThemeParams();
  /* const viewport = useViewport();*/
  const initDataTG = useInitData();

  useEffect(() => {
    return bindMiniAppCSSVars(miniApp, themeParams);
  }, [miniApp, themeParams]);

  useEffect(() => {
    return bindThemeParamsCSSVars(themeParams);
  }, [themeParams]);

  /* useEffect(() => {
    return viewport && bindViewportCSSVars(viewport);
  }, [viewport]);*/

  /* if (!(initDataTG?.user && whiteListIDs.indexOf(initDataTG.user.id) !== -1)) {
    return <WorkInProgress />;
  }*/

  /* return <WorkInProgress />;*/

  return (
    <Suspense fallback={<Preloader />}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<MainLayout />}>
            <Route index element={<Main />} />
            <Route path='frens' element={<Frens />} />
            <Route path='game-wallet' element={<Wallet />} />
            <Route path='tasks' element={<Tasks />} />
            {!isDevMode && <Route path='*' element={<Navigate to={'/'} replace />} />}
          </Route>
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}

export default App;
