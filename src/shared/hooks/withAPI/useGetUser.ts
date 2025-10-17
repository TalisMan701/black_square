import {useMeMutation} from '~shared/redux/reducers/UserReducer/UserApiSlice.ts';
import {setUser} from '~shared/redux/reducers/UserReducer/UserSlice.ts';
import {useAppDispatch, useAppSelector} from '~shared/hooks/reduxHooks.ts';
import {
  selectCurrentToken,
  selectCurrentUser,
} from '~shared/redux/reducers/UserReducer/UserSelectors.ts';
import {useEffect} from 'react';

export function useGetUser() {
  const [getMe, {isLoading, error}] = useMeMutation();
  const user = useAppSelector(selectCurrentUser);
  const token = useAppSelector(selectCurrentToken);

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (token) {
      getMe()
        .unwrap()
        .then((response) => {
          dispatch(setUser(response));
        })
        .catch((e) => {
          console.log(e);
        });
    }
  }, [token]);

  return {user, isLoading: isLoading, error: error};
}
