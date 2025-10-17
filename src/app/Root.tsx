import React, {FC, useEffect, useMemo} from 'react';
import {Provider} from 'react-redux';
import {SkeletonTheme} from 'react-loading-skeleton';
import App from '~app/App.tsx';
import {persistStore} from 'redux-persist';
import {PersistGate} from 'redux-persist/integration/react';
import {ToastContainer} from 'react-toastify';
import {setupStore} from '~shared/redux/redux-store.ts';
import {isDevMode} from '~shared/config/constants.ts';
import {TonConnectUIProvider} from '@tonconnect/ui-react';
import {SDKProvider} from '@telegram-apps/sdk-react';
import {I18nextProvider} from 'react-i18next';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import i18n from './i18n.js';
import {ErrorBoundary} from '~shared/components/ErrorBoundary';
import {CoinsProvider} from '~shared/Contexts/CoinsContext/CoinsContext.tsx';
import CoinsContainer from '~shared/Contexts/CoinsContext/components/CoinsContainer/CoinsContainer.tsx';
import {Preloader} from '~widgets/Preloader';

export const store = setupStore();
const persistor = persistStore(store);

const ErrorBoundaryError: FC<{error: unknown}> = ({error}) => (
  <div>
    <p>An unhandled error occurred:</p>
    <blockquote>
      <code>
        {error instanceof Error
          ? error.message
          : typeof error === 'string'
            ? error
            : JSON.stringify(error)}
      </code>
    </blockquote>
  </div>
);

const Inner: FC = () => {
  const manifestUrl = useMemo(() => {
    return new URL('tonconnect-manifest.json', window.location.href).toString();
  }, []);

  useEffect(() => {
    if (isDevMode) {
      import('eruda').then((lib) => lib.default.init());
    }
  }, []);

  return (
    <Provider store={store}>
      <PersistGate loading={<Preloader />} persistor={persistor}>
        <I18nextProvider i18n={i18n}>
          <SkeletonTheme baseColor='#0c0c0c81' highlightColor='#6b6b6b9f'>
            <TonConnectUIProvider manifestUrl={manifestUrl}>
              <SDKProvider acceptCustomStyles debug={isDevMode}>
                <CoinsProvider>
                  <App />
                  <CoinsContainer />
                </CoinsProvider>
              </SDKProvider>
            </TonConnectUIProvider>
            <ToastContainer theme={'colored'} position={'top-center'} hideProgressBar />
          </SkeletonTheme>
        </I18nextProvider>
      </PersistGate>
    </Provider>
  );
};

const Root = () => {
  return (
    <ErrorBoundary fallback={ErrorBoundaryError}>
      <Inner />
    </ErrorBoundary>
  );
};

export default Root;
