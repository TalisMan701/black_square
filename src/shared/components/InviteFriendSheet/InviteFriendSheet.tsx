import React, {FC} from 'react';
import classes from './InviteFriendSheet.module.scss';
import {InviteFriendSheetProps} from './InviteFriendSheet.types.ts';
import cx from 'classnames';
import {useAppDispatch, useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {useTranslation} from 'react-i18next';
import {Button} from '~shared/components/Button';
import {ClipLoader} from 'react-spinners';
import {toast} from 'react-toastify';
import Sheet from 'react-modal-sheet';
import {setIsOpenInviteFriendModal} from '~shared/redux/reducers/SimpleModals/SimpleModalsSlice.ts';
import {selectIsOpenInviteFriendModal} from '~shared/redux/reducers/SimpleModals/SimpleModalsSelectors.ts';
import {botURL} from '~shared/config/constants.ts';
import {useGetInviteLinkMutation} from '~shared/redux/reducers/UserReducer/UserApiSlice.ts';
import {selectCurrentUser} from '~shared/redux/reducers/UserReducer/UserSelectors.ts';

export const InviteFriendSheet: FC<InviteFriendSheetProps> = ({className}) => {
  const [getInviteLink, {isLoading: isLoadingGetInviteLink, error: errorInviteLink}] =
    useGetInviteLinkMutation();
  const isOpen = useAppSelector(selectIsOpenInviteFriendModal);

  const user = useAppSelector(selectCurrentUser);

  if (!user) return null;

  const dispatch = useAppDispatch();
  const close = () => {
    dispatch(setIsOpenInviteFriendModal(false));
  };

  const {t} = useTranslation();

  const handlerClickInviteFriend = () => {
    getInviteLink()
      .unwrap()
      .then((response) => {
        console.log(response);
        // toast.success(t('Modals.share.toasts.successSendBot'));
      })
      .catch((e) => {
        console.log(e);
        /* toast.success(
          `${t('Modals.share.toasts.cannotSendBot')}  ${t('All.toasts.errorServer')} [${e.status} ${e?.data?.messgae}]. ${t('All.toasts.tryLater')}!`,
        );*/
      });
  };

  const handlerClickCopy = () => {
    navigator.clipboard.writeText(`${botURL}?start=${user.id}`).then(
      () => {
        // toast.success(t('All.toasts.linkCopy'));
      },
      () => {
        /* toast.error(
          `${t('All.toasts.cannotLinkCopy')} ${t('PersonalCabinetPage.toasts.trySendLinkInBot')}`,
        );*/
      },
    );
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
            <Button onClick={handlerClickCopy} className={cx(classes.btn)} size={'small'}>
              <span>Copy</span>
            </Button>
            <Button
              tag={'a'}
              target={'_blank'}
              href={`https://t.me/share/url?url=${encodeURIComponent(botURL)}?start=${user.id}&text=${encodeURIComponent('\nHello, my friend 👋🏻\n\nЗалетай на нашу спортивную базу, прокачивай своего персонажа, добывай токены и ценные призы ⭐️⭐️⭐️')}`}
              className={classes.btn}
              size={'small'}
            >
              <span>Share</span>
            </Button>
            <Button
              onClick={handlerClickInviteFriend}
              className={cx(classes.btn)}
              size={'small'}
              disabled={isLoadingGetInviteLink}
            >
              {isLoadingGetInviteLink ? (
                <ClipLoader size={20} color={'#FFFFFF'} />
              ) : (
                <span>Send to bot</span>
              )}
            </Button>
          </div>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop onTap={close} />
    </Sheet>
  );
};
