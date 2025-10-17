import {combineReducers, configureStore} from '@reduxjs/toolkit';
import {persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER} from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import {userSlice} from './reducers/UserReducer/UserSlice';
import {walletSlice} from './reducers/Wallet/WalletSlice';
import {simpleModalsSlice} from './reducers/SimpleModals/SimpleModalsSlice';
import {apiSlice} from '~shared/api/apiSlice.ts';
import {settingsSlice} from './reducers/SettingsReducer/SettingsSlice';
import {isDevMode} from '~shared/config/constants.ts';
import {questsSlice} from './reducers/Quests/QuestsSlice';

const settingsPersistConfig = {
  key: 'settings',
  storage,
};

const rootReducer = combineReducers({
  [apiSlice.reducerPath]: apiSlice.reducer,
  user: userSlice.reducer,
  wallet: walletSlice.reducer,
  simpleModals: simpleModalsSlice.reducer,
  quests: questsSlice.reducer,
  settings: persistReducer(settingsPersistConfig, settingsSlice.reducer),
});

export const setupStore = () => {
  return configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => {
      return getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }).concat(apiSlice.middleware);
    },
    devTools: isDevMode,
  });
};

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
