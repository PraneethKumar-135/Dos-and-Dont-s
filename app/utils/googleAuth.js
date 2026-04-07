import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import { postUserLogin } from "@/services/internal/authservice";
import { setUser } from "@/redux/slice/authSlice";

export const handleGoogleAuth = async (googleToken, dispatch, onClose) => {
  Cookies.set("access_token", googleToken);
  const response = await postUserLogin({ token: googleToken });
  if (response) {
    const { accessToken, refreshToken } = response;
    const decoded = jwtDecode(accessToken);
    dispatch(setUser(decoded));
    Cookies.set("access_token", `Bearer ${accessToken}`);
    Cookies.set("refresh_token", refreshToken);
    if (onClose) onClose(false);
  }
  window.location.reload();
};
