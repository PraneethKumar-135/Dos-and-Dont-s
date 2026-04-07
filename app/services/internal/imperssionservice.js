import axiosClient from "../http/axios.client";

export const putAllImpression = (PageName) => {
  return axiosClient.put("/PageAccessInfo/api/PageAccessInfo", null, {
    params: {
      pageName: PageName,
    },
  });
};
