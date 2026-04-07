import axiosClient from "../http/axios.client";

export const postUserLogin = () => {
  return axiosClient.post("/api/auth/");
};

export const postUserLogout = (refreshToken) => {
  return axiosClient.post("/api/auth/logout", {
    refreshToken: refreshToken,
  });
};
