import axiosClient from "../http/axios.client";

export const postDontInformation = (dontsData) => {
  return axiosClient.post("/Donts/api/Donts", dontsData);
};
