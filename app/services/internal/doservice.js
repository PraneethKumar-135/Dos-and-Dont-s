import axiosClient from "../http/axios.client";

export const postDoInformation = (dosData) => {
  return axiosClient.post("/Dos/api/Dos", dosData);
};
