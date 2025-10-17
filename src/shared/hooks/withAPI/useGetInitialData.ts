import {useGetUser} from '~shared/hooks/withAPI/useGetUser.ts';
import {useEffect} from 'react';
import {setToken} from '~shared/redux/reducers/UserReducer/UserSlice.ts';
import {useAppDispatch} from '~shared/hooks/reduxHooks.ts';
import {isDevMode, isLocalMode} from '~shared/config/constants.ts';
import {useTranslation} from 'react-i18next';
import {useInitData, useLaunchParams} from '@telegram-apps/sdk-react';
import {useGetWallet} from '~shared/hooks/withAPI/useGetWallet.ts';

export function useGetInitialData() {
  const {user, isLoading: isLoadingGetUser, error: errorUser} = useGetUser();
  const {wallet, isLoading: isLoadingGetWaller, error: errorWallet} = useGetWallet();

  const {i18n} = useTranslation();

  const initDataTG = useInitData();
  const token = useLaunchParams().initDataRaw;

  const tokenLocal =
    'user=%7B%22id%22%3A421306123%2C%22first_name%22%3A%22Pavel%22%2C%22last_name%22%3A%22Kompaneets%22%2C%22username%22%3A%22TalisMan701%22%2C%22language_code%22%3A%22ru%22%2C%22is_premium%22%3Atrue%2C%22allows_write_to_pm%22%3Atrue%2C%22photo_url%22%3A%22https%3A%5C%2F%5C%2Ft.me%5C%2Fi%5C%2Fuserpic%5C%2F320%5C%2FQlZnO3PLPDSJxmdLk-7mv6jL9R13Lm-Y-eudE7exK28.svg%22%7D&chat_instance=-8516734036797023259&chat_type=sender&auth_date=1734610835&signature=IsbQ8LdTvpaPEHjKwLdXJhLkTBqJUB1Vxo8Om1W80SGSMWUlfmGJP2NQVXM-VF3oJBMbvBvP23L63pdhFmihAg&hash=8fb3954a81d88176beb42f0112177e3406d2bd2ef1278c99988ac9b73d6e7d11';
  /* const tokenLocal =
    'query_id=AAHDiA8XAwAAAMOIDxcTfqen&user=%7B%22id%22%3A6829344963%2C%22first_name%22%3A%22Pavel%22%2C%22last_name%22%3A%22Kompaneets%22%2C%22language_code%22%3A%22en%22%2C%22allows_write_to_pm%22%3Atrue%7D&auth_date=1718626006&hash=9733750b8c11d9b5397c134d6cf3a258c36c82bcc4f7237f54e5759fd0710996';*/

  const dispatch = useAppDispatch();

  useEffect(() => {
    const _token = isLocalMode ? tokenLocal : isDevMode && !token ? tokenLocal : token;
    dispatch(setToken(_token ?? ''));
    window.TMAds?.init({
      app_key: isDevMode ? 'a9c7cb367506b229c4f222ebac560aa6' : 'f17a56738fb21e34aeeab77e91fa3678',
      init_data: _token ?? '',
      init_data_unsafe: initDataTG,
      debug_mode: false,
    });
    window.TMAds?.addCallback('onRewardedAdLoadSuccess', function () {
      console.log('TMAds video loaded');
    });

    window.TMAds?.addCallback('onRewardedAdLoadFail', function () {
      console.log('TMAds video failed');
    });
    /* window.TMAds?.show('top');*/
  }, [token]);

  useEffect(() => {
    // alert(JSON.stringify(initDataTG));
    if (initDataTG && initDataTG?.user && initDataTG?.user?.languageCode) {
      i18n.changeLanguage(initDataTG.user.languageCode);
    }
  }, [initDataTG]);

  const isLoadingCurrent =
    (!user && !errorUser) || isLoadingGetUser || (!wallet && !errorWallet) || isLoadingGetWaller;

  const isFailedCurrent = !!errorUser || !!errorWallet;

  const isSuccessCurrent = !!user && !!wallet;

  const isNoRegisteredUserCurrent =
    !!errorWallet &&
    'status' in errorWallet &&
    (errorWallet.status === 404 || errorWallet.status === 401);

  console.log(isNoRegisteredUserCurrent);

  console.log(isLoadingCurrent, isFailedCurrent, isSuccessCurrent);

  return {
    isLoading: isLoadingCurrent,
    isSuccess: isSuccessCurrent,
    isFailed: isFailedCurrent,
    isNoRegisteredUser: isNoRegisteredUserCurrent,
    error: [errorUser, errorWallet],
  };
}
