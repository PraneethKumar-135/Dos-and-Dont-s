"use client";

import { useGoogleOneTapLogin } from "@react-oauth/google";
import { useDispatch, useSelector } from "react-redux";
import { handleGoogleAuth } from "@/utils/googleAuth";

export default function GoogleOneTap() {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.authSlice.user);
  useGoogleOneTapLogin({
    onSuccess: async (credentialResponse) => {
      try {
        await handleGoogleAuth(credentialResponse.credential, dispatch);
      } catch (e) {
        console.error("One Tap login failed", e);
      }
    },
    onError: () => console.log("One Tap failed"),
    disabled: !!user,
    cancel_on_tap_outside: true,
  });
  return null;
}
