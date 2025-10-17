import React from 'react';
import ReactDOM from 'react-dom/client';
import '~shared/assets/styles/globals.scss';
import 'react-toastify/dist/ReactToastify.css';
import 'react-loading-skeleton/dist/skeleton.css';
import * as Sentry from '@sentry/react';
import Root from '~app/Root.tsx';
import {isDevMode, isLocalMode} from '~shared/config/constants.ts';

Sentry.init({
  dsn: 'https://00ff7a75d4a0afb22c25160d9708e6f9@o4507273379971072.ingest.us.sentry.io/4507273392226304',
  integrations: [Sentry.browserTracingIntegration(), Sentry.httpClientIntegration()],
  sendDefaultPii: true,
  // Performance Monitoring
  tracesSampleRate: 1.0, //  Capture 100% of the transactions
  // Set 'tracePropagationTargets' to control for which URLs distributed tracing should be enabled
  // tracePropagationTargets: ['localhost', /^\//],
  // Session Replay
  replaysSessionSampleRate: 0.1, // This sets the sample rate at 10%. You may want to change it to 100% while in development and then sample at a lower rate in production.
  replaysOnErrorSampleRate: 1.0, // If you're not already sampling the entire session, change the sample rate to 100% when sampling sessions where errors occur.
});

if (isLocalMode) {
  Object.defineProperty(window, 'self', {
    get: function () {
      return {};
    },
  });
  sessionStorage.setItem('tma.js/closing-behavior', '{"isConfirmationNeeded":true}');
  sessionStorage.setItem(
    'telegram-apps/launch-params',
    '"tgWebAppPlatform=weba&tgWebAppThemeParams=%7B%22bg_color%22%3A%22%23ffffff%22%2C%22text_color%22%3A%22%23000000%22%2C%22hint_color%22%3A%22%23707579%22%2C%22link_color%22%3A%22%233390ec%22%2C%22button_color%22%3A%22%233390ec%22%2C%22button_text_color%22%3A%22%23ffffff%22%2C%22secondary_bg_color%22%3A%22%23f4f4f5%22%2C%22header_bg_color%22%3A%22%23ffffff%22%2C%22accent_text_color%22%3A%22%233390ec%22%2C%22section_bg_color%22%3A%22%23ffffff%22%2C%22section_header_text_color%22%3A%22%23707579%22%2C%22subtitle_text_color%22%3A%22%23707579%22%2C%22destructive_text_color%22%3A%22%23e53935%22%7D&tgWebAppVersion=7.2&tgWebAppData=query_id%3DAAELnxwZAAAAAAufHBku07Cl%26user%3D%257B%2522id%2522%253A421306123%252C%2522first_name%2522%253A%2522Pavel%2522%252C%2522last_name%2522%253A%2522Kompaneets%2522%252C%2522username%2522%253A%2522TalisMan701%2522%252C%2522language_code%2522%253A%2522en%2522%252C%2522allows_write_to_pm%2522%253Atrue%257D%26auth_date%3D1716330313%26hash%3D15af0efc7f74cf688acff856e63a89fe4fd517a93875d35551886fe8222b5351"',
  );
  sessionStorage.setItem(
    '__telegram__themeParams',
    '{"bg_color":"#ffffff","text_color":"#000000","hint_color":"#707579","link_color":"#3390ec","button_color":"#3390ec","button_text_color":"#ffffff","secondary_bg_color":"#f4f4f5","header_bg_color":"#ffffff","accent_text_color":"#3390ec","section_bg_color":"#ffffff","section_header_text_color":"#707579","subtitle_text_color":"#707579","destructive_text_color":"#e53935"}',
  );
  sessionStorage.setItem(
    '__telegram__initParams',
    '{"tgWebAppData":"query_id=AAELnxwZAAAAAAufHBku07Cl&user=%7B%22id%22%3A421306123%2C%22first_name%22%3A%22Pavel%22%2C%22last_name%22%3A%22Kompaneets%22%2C%22username%22%3A%22TalisMan701%22%2C%22language_code%22%3A%22en%22%2C%22allows_write_to_pm%22%3Atrue%7D&auth_date=1716330313&hash=15af0efc7f74cf688acff856e63a89fe4fd517a93875d35551886fe8222b5351","tgWebAppVersion":"7.2","tgWebAppPlatform":"weba","tgWebAppThemeParams":"{\\"bg_color\\":\\"#ffffff\\",\\"text_color\\":\\"#000000\\",\\"hint_color\\":\\"#707579\\",\\"link_color\\":\\"#3390ec\\",\\"button_color\\":\\"#3390ec\\",\\"button_text_color\\":\\"#ffffff\\",\\"secondary_bg_color\\":\\"#f4f4f5\\",\\"header_bg_color\\":\\"#ffffff\\",\\"accent_text_color\\":\\"#3390ec\\",\\"section_bg_color\\":\\"#ffffff\\",\\"section_header_text_color\\":\\"#707579\\",\\"subtitle_text_color\\":\\"#707579\\",\\"destructive_text_color\\":\\"#e53935\\"}"}',
  );
  sessionStorage.setItem(
    'telegram-apps/viewport',
    '{"height":610,"isExpanded":true,"stableHeight":610,"width":375}',
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(<Root />);
