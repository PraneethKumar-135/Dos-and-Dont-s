import axiosClient from "../http/axios.client";

export const postUserVote = (voteData) => {
  return axiosClient.post("/Vote/api/Vote", voteData);
};
