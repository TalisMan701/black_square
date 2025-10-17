import {useEffect} from 'react';
import {setWallet} from '~shared/redux/reducers/Wallet/WalletSlice.ts';
import {useGetWalletMutation} from '~shared/redux/reducers/Wallet/WalletApiSlice.ts';
import {useAppDispatch, useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {selectWallet} from '~shared/redux/reducers/Wallet/WalletSelectors.ts';
import {selectCurrentToken} from '~shared/redux/reducers/UserReducer/UserSelectors.ts';

export function useGetWallet() {
  const [getWallet, {isLoading, error}] = useGetWalletMutation();
  const wallet = useAppSelector(selectWallet);
  const token = useAppSelector(selectCurrentToken);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (token) {
      getWallet()
        .unwrap()
        .then((wallets) => {
          if (wallets.length <= 0) return;
          const _wallet = wallets[0];
          dispatch(setWallet({..._wallet, balance: Number(_wallet.balance)}));
        })
        .catch((e) => {
          console.log(e);
        });
    }
  }, [token]);

  return {
    wallet,
    isLoading: isLoading,
    error: error,
  };
}
