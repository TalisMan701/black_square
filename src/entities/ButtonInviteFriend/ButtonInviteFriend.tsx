import React, {FC} from 'react';
import {ButtonInviteFriendProps} from '~entities/ButtonInviteFriend/ButtonInviteFriend.types.ts';
import classes from './ButtonInviteFriend.module.scss';
import {ClipLoader} from 'react-spinners';
import {Button} from '~shared/components/Button';
import {botURL} from '~shared/config/constants.ts';
import {toast} from 'react-toastify';
import {useGetInviteLinkMutation} from '~shared/redux/reducers/UserReducer/UserApiSlice.ts';
import {useTranslation} from 'react-i18next';
import {useAppDispatch, useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {selectCurrentUser} from '~shared/redux/reducers/UserReducer/UserSelectors.ts';
import {setIsOpenInviteFriendModal} from '~shared/redux/reducers/SimpleModals/SimpleModalsSlice.ts';

export const ButtonInviteFriend: FC<ButtonInviteFriendProps> = ({className, title}) => {
  const dispatch = useAppDispatch();

  const handlerClickInviteFriend = () => {
    dispatch(setIsOpenInviteFriendModal(true));
  };

  return (
    <Button withoutDiffTime onClick={handlerClickInviteFriend} className={classes.inviteFriendBtn}>
      <span>{title}</span>
    </Button>
  );
};
