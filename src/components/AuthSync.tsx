import { useEffect } from "react";
import { useOktaAuth } from "@okta/okta-react";

import { useAppDispatch } from "@/redux/hooks";
import {
  loginSuccess,
  logoutSuccess,
} from "@/redux/slices/authSlice";

export default function AuthSync() {
  const { authState, oktaAuth } =
    useOktaAuth();

  const dispatch = useAppDispatch();

  useEffect(() => {
    const syncUser = async () => {
      if (authState?.isAuthenticated) {
        const user =
          await oktaAuth.getUser();

        dispatch(
          loginSuccess({
            name: user.name,
            email: user.email,
          })
        );
      } else {
        dispatch(logoutSuccess());
      }
    };

    syncUser();
  }, [authState, dispatch, oktaAuth]);

  return null;
}