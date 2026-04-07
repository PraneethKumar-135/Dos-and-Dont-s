import axiosClient from "../http/axios.client";

export const getDodInformation = (placeName) => {
  return axiosClient.get("/Subject/api/Subject", {
    params: {
      subjectName: placeName,
      isVoteDetail: false,
    },
  });
};
