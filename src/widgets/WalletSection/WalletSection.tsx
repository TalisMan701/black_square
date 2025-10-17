import React, {FC} from 'react';
import classes from './WalletSection.module.scss';
import {WalletSectionProps} from './WalletSection.types.ts';
import cx from 'classnames';
import {ConnectTonWalletBtn} from '~entities/ConnectTonWalletBtn';
export const WalletSection: FC<WalletSectionProps> = ({className}) => {
  return (
    <div className={cx(classes.wrapper, className)}>
      <h2 className={classes.title}>Wallet</h2>
      <ConnectTonWalletBtn />
    </div>
  );
};
