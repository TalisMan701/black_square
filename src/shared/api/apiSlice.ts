import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {backendURL} from '~shared/config/constants.ts';
import {RootState} from '~shared/redux/redux-store.ts';
import {getLanguageForBackend} from '~shared/utils/getLanguageForBackend.ts';

const baseQuery = fetchBaseQuery({
  baseUrl: backendURL,
  credentials: 'include',
  prepareHeaders: (headers, api) => {
    const token = (api.getState() as RootState).user.token;
    const language = localStorage.getItem('i18nextLng');

    let deviceKey = '';
    if (navigator.userAgent.match(/Android/i)) {
      deviceKey = 'android';
    } else if (navigator.userAgent.match(/iPhone|iPad|iPod/i)) {
      deviceKey = 'ios';
    }

    if (token) {
      headers.set('authorization', `${token}`);
      headers.set('X-User-Region-Key', `${getLanguageForBackend(language ?? '')}`);
      headers.set('X-User-Device-Key', `${deviceKey}`);
    }
    return headers;
  },
});

export const apiSlice = createApi({
  baseQuery: baseQuery,
  endpoints: () => ({}),
});
