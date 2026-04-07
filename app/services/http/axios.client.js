import axios from "axios";
import dayjs from "dayjs";
import { jwtDecode } from "jwt-decode";
import Cookies from "js-cookie";
import { store } from "@/redux/store";
import { clearUser } from "@/redux/slice/authSlice";

const axiosClientInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
    "X-SECURE-API": process.env.NEXT_PUBLIC_SECURE_KEY,

    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
    Pragma: "no-cache",
    Expires: "0",
  },
});
axiosClientInstance.interceptors.request.use(async (config) => {
  let token = Cookies.get("access_token");
  const refresh = Cookies.get("refresh_token");

  if (token) {
    const decoded = jwtDecode(token);
    const isExpired = dayjs.unix(decoded.exp).diff(dayjs()) < 10000; // 10s buffer

    if (isExpired) {
      try {
        const res = await axios.post(
          `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/refresh`,
          { refreshToken: refresh },
          {
            headers: {
              "X-SECURE-API": process.env.NEXT_PUBLIC_SECURE_KEY,
            },
          }
        );
        token = res.data.accessToken;
        Cookies.set("access_token", `Bearer ${token}`); // update cookie
      } catch (err) {
        if (err.response && err.response.status === 401) {
          store.dispatch(clearUser());
        }
      }
    }

    if (Cookies.get("access_token")) {
      config.headers.Authorization = Cookies.get("access_token");
    }
  }
  return config;
});

axiosClientInstance.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

export default axiosClientInstance;
