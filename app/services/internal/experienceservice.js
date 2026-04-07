import axiosClient from "../http/axios.client";

export const postExperienceInfo = (FeedbackData) => {
  return axiosClient.post("/Experience/api/Experience", FeedbackData);
};
