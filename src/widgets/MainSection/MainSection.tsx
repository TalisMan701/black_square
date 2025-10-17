import React, {FC} from 'react';
import classes from './MainSection.module.scss';
import {MainSectionProps} from './MainSection.types';
import cx from 'classnames';
import {Button} from '~shared/components/Button';
import {Square} from '~entities/Square';
import {useAppDispatch, useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {selectWallet} from '~shared/redux/reducers/Wallet/WalletSelectors.ts';
import {convertPriceToString} from '~shared/utils/convertPriceToString.ts';
import {setOnboarding} from '~shared/redux/reducers/SettingsReducer/SettingsSlice.ts';
import {setIsOpenClaimTokenSheet} from '~shared/redux/reducers/SimpleModals/SimpleModalsSlice';
export const MainSection: FC<MainSectionProps> = ({className}) => {
  const wallet = useAppSelector(selectWallet);

  const dispatch = useAppDispatch();

  const handleClickBuy = () => {
    dispatch(setIsOpenClaimTokenSheet(true));
  };

  const handleClickOnboard = () => {
    dispatch(setOnboarding(false));
  };

  return (
    <div className={cx(classes.wrapper, className)}>
      <span className={classes.balance}>{convertPriceToString(wallet?.balance ?? 0)} $blck</span>
      <Square />
      <Button onClick={handleClickBuy} withoutDiffTime className={classes.btn}>
        <span>$blck Claim</span>
      </Button>
      <Button
        size={'small'}
        tag={'a'}
        href={'https://t.me/blacksqare'}
        target={'_blank'}
        className={classes.btnLink}
      >
        <span>Join community</span>
      </Button>
      <Button size={'small'} onClick={handleClickOnboard} className={classes.btnOnboard}>
        <span>Intro</span>
      </Button>
    </div>
  );
};
