export const MODAL_PORTAL_ID = 'MODAL_PORTAL_ID';

export const backendURL = import.meta.env?.VITE_API_URL || 'https://api.asdasdasd.space/api/';
export const botURL = import.meta.env?.VITE_BOT_URL || 'https://t.me/zzzxxxcccxxxzzz_bot';

export const isDevMode = import.meta.env?.VITE_MODE_LOCAL === 'dev';
export const isLocalMode = import.meta.env?.VITE_MODE_LOCAL_MY === 'yes';
export const tokenName = 'BODY';

export const whiteListIDs = [421306123, 736693253, 514842497, 611826098, 2100676836, 542757272];

export const LOCALES_OBJ = {
  ru: {title: 'Russia'},
  en: {title: 'English'},
  /* uz: {title: 'Uzbekistan'},*/
};

export type LOCALES = keyof typeof LOCALES_OBJ;

export const shakeAnimation = {
  shake: {
    scale: [1, 1.01, 1.01, 1.01, 1.01, 1],
    x: [0, -2, 2, -2, 2, 0],
    y: [0, 2, -2, 2, -2, 0],
    transition: {
      duration: 0.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

export const payTonAddress = 'UQCCRtrXqmn95tzu0e2OlFWym9EeVt9bLkrHuck_Iz5QI5-V';
