import React, {FC, useEffect} from 'react';
import classes from './ConnectTonWalletBtn.module.scss';
import {ConnectTonWalletBtnProps} from './ConnectTonWalletBtn.types';
import {
  useIsConnectionRestored,
  useTonAddress,
  useTonConnectUI,
  useTonWallet,
} from '@tonconnect/ui-react';
import {Button} from '~shared/components/Button';
import {CloseIcon} from '~shared/components/Icons/CloseIcon';
import {useTranslation} from 'react-i18next';
import {ClipLoader} from 'react-spinners';
import cx from 'classnames';
import {convertAddressToShort} from '~shared/utils/convertAddressToShort';

const storageKey = 'saved-wallet';

export const ConnectTonWalletBtn: FC<ConnectTonWalletBtnProps> = ({className}) => {
  const {t} = useTranslation();

  const isConnectionRestored = useIsConnectionRestored();
  const [tonConnectUI] = useTonConnectUI();
  const address = useTonAddress();
  const wallet = useTonWallet();

  const handleClickConnectTonWallet = () => {
    tonConnectUI.openModal();
  };

  const handleClickDisconnect = () => {
    tonConnectUI.disconnect();
  };

  useEffect(() => {
    if (!isConnectionRestored) return;
    if (!wallet) return;

    const isSavedWallet = localStorage.getItem(storageKey) === address;
    if (isSavedWallet) return;
  }, [wallet, isConnectionRestored]);

  return (
    <div className={cx(classes.wrapper, className)}>
      <Button
        disabled={!!wallet || !isConnectionRestored}
        withoutDiffTime
        size={'small'}
        className={classes.btnConnectWallet}
        onClick={handleClickConnectTonWallet}
      >
        {!isConnectionRestored ? (
          <ClipLoader size={24} color={'#FFFFFF'} />
        ) : (
          <span>{wallet ? convertAddressToShort(address) : 'CONNECT WALLET'}</span>
        )}
      </Button>
      {!!wallet && (
        <Button withoutDiffTime onClick={handleClickDisconnect} size={'xsmall'} variant={'ghost'}>
          <CloseIcon fill={'#FFFFFF'} width={14} height={14} />
        </Button>
      )}
    </div>
  );
};
