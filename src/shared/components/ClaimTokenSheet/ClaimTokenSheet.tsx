import React, {FC, useMemo, useState} from 'react';
import classes from './ClaimTokenSheet.module.scss';
import {ClaimTokenSheetProps} from './ClaimTokenSheet.types';
import cx from 'classnames';
import {useAppDispatch, useAppSelector} from '~shared/hooks/reduxHooks';
import {selectIsOpenClaimTokenSheet} from '~shared/redux/reducers/SimpleModals/SimpleModalsSelectors';
import {setIsOpenClaimTokenSheet} from '~shared/redux/reducers/SimpleModals/SimpleModalsSlice';
import {useTranslation} from 'react-i18next';
import Sheet from 'react-modal-sheet';
import {Button} from '../Button';
import {selectWallet} from '~shared/redux/reducers/Wallet/WalletSelectors';
import {
  useGetPaymentLinkMutation,
  useGetProductsQuery,
  useSendHashTxMutation,
} from '~shared/redux/reducers/UserReducer/UserApiSlice';
import {addBalance} from '~shared/redux/reducers/Wallet/WalletSlice';
import {ClipLoader} from 'react-spinners';
import {useInvoice} from '@telegram-apps/sdk-react';
import {Address, beginCell, Cell, storeMessage} from 'ton-core';
import {useIsConnectionRestored, useTonConnectUI, useTonWallet} from '@tonconnect/ui-react';
import {payTonAddress} from '~shared/config/constants';

export const ClaimTokenSheet: FC<ClaimTokenSheetProps> = ({className}) => {
  const {t} = useTranslation();

  const invoice = useInvoice();

  const {data: products, isLoading: isLoadingGetProducts} = useGetProductsQuery();
  const [getPaymentLink, {isLoading: isLoadingGetPaymentLink}] = useGetPaymentLinkMutation();
  const [sendHashTx, {isLoading: isLoadingSendHashTx}] = useSendHashTxMutation();

  const [isLoadingBuyWithStar, setIsLoadingBuyWithStar] = useState<boolean>(false);
  const [isLoadingBuyWithTon, setIsLoadingBuyWithTon] = useState<boolean>(false);
  const [isLoadingSendTransaction, setIsLoadingSendTransaction] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);

  const isConnectionRestored = useIsConnectionRestored();
  const walletTon = useTonWallet();
  const [tonConnectUI] = useTonConnectUI();

  const wallet = useAppSelector(selectWallet);

  const isOpen = useAppSelector(selectIsOpenClaimTokenSheet);

  const dispatch = useAppDispatch();

  const productWithStar = useMemo(() => {
    if (!products) return undefined;
    return products.find((product) => product.currency !== 'TON');
  }, [products]);

  const productWithTon = useMemo(() => {
    if (!products) return undefined;
    return products.find((product) => product.currency === 'TON');
  }, [products]);

  const disabledBtnStars: boolean = useMemo(() => {
    if (completed) return true;
    if (!productWithStar) return true;
    if (isLoadingBuyWithStar) return true;
    if (isLoadingGetPaymentLink) return true;
    return false;
  }, [productWithStar, completed, isLoadingBuyWithStar]);

  const disabledBtnTon: boolean = useMemo(() => {
    if (completed) return true;
    if (!productWithTon) return true;
    if (isLoadingBuyWithTon) return true;
    if (isLoadingSendTransaction) return true;
    if (isLoadingGetPaymentLink) return true;
    return false;
  }, [productWithTon, completed, isLoadingBuyWithTon, isLoadingSendTransaction]);

  const close = () => {
    dispatch(setIsOpenClaimTokenSheet(false));
  };

  const handleClickBuyWithStars = () => {
    if (!productWithStar) return;

    const product = productWithStar;

    setIsLoadingBuyWithStar(true);

    getPaymentLink(product.id)
      .unwrap()
      .then((response) => {
        invoice.open(response, 'url').then((status) => {
          if (status === 'paid') {
            dispatch(addBalance(product.payload.count));
            setCompleted(true);
          }
        });
      })
      .finally(() => {
        setIsLoadingBuyWithStar(false);
      });
  };

  const handleClickBuyWithTon = () => {
    if (!productWithTon) return;

    if (!walletTon) {
      tonConnectUI.openModal();
      return;
    }

    const product = productWithTon;

    setIsLoadingBuyWithTon(true);

    getPaymentLink(product.id)
      .unwrap()
      .then((response) => {
        setIsLoadingSendTransaction(true);

        const transactionBody = beginCell().storeUint(0, 32).storeStringTail(response).endCell();

        const transaction = {
          validUntil: Math.floor(Date.now() / 1000) + 360, // 360 sec
          messages: [
            {
              address: payTonAddress,
              amount: `${Number(product.price) * 1000000000}`,
              payload: transactionBody.toBoc().toString('base64'),
            },
          ],
        };

        tonConnectUI
          .sendTransaction(transaction)
          .then((response) => {
            sendHashTx({address: tonConnectUI.account!.address, boc: response.boc});
            setCompleted(true);
          })
          .finally(() => {
            setIsLoadingSendTransaction(false);
          });
      })
      .finally(() => {
        setIsLoadingBuyWithTon(false);
      });
  };

  return (
    <Sheet
      detent={'content-height'}
      className={cx(className, classes.modal)}
      isOpen={isOpen}
      onClose={close}
    >
      <Sheet.Container className={classes.container}>
        <Sheet.Header />
        <Sheet.Content>
          <div className={classes.content}>
            <Button
              disabled={disabledBtnStars}
              onClick={handleClickBuyWithStars}
              className={cx(classes.btn)}
              size={'small'}
              withoutDiffTime
            >
              {isLoadingBuyWithStar ? (
                <ClipLoader size={20} color={'#FFFFFF'} />
              ) : (
                <>
                  {productWithStar ? (
                    <div className={classes.btnInner}>
                      <span>{productWithStar.name}</span>
                      <span>{productWithStar.price} Stars</span>
                    </div>
                  ) : (
                    <span style={{width: '100%', textAlign: 'center'}}>$BLCK CLAIM</span>
                  )}
                </>
              )}
            </Button>
            <span className={classes.or}>OR</span>
            <Button
              disabled={disabledBtnTon}
              onClick={handleClickBuyWithTon}
              className={cx(classes.btn)}
              size={'small'}
              withoutDiffTime
            >
              {isLoadingBuyWithTon || isLoadingSendTransaction || isLoadingSendHashTx ? (
                <ClipLoader size={20} color={'#FFFFFF'} />
              ) : (
                <>
                  {productWithTon ? (
                    <div className={classes.btnInner}>
                      <span>{productWithTon.name}</span>
                      <span>{productWithTon.price} TON</span>
                    </div>
                  ) : (
                    <span style={{width: '100%', textAlign: 'center'}}>$BLCK CLAIM</span>
                  )}
                </>
              )}
            </Button>
          </div>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop onTap={close} />
    </Sheet>
  );
};
