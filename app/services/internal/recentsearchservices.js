import axiosClient from "../http/axios.client";

export const getRecentSearch = (topFive) => {
  return axiosClient.get(
    "/RecentSearches/api/RecentSearches/TopRecentSearches",
    {
      params: { top_n: topFive },
    },
  );
};
export const putRecentSearchPinned = (pinId, pinned) => {
  return axiosClient.put("/RecentSearches/api/RecentSearches/Pin", null, {
    params: { Id: pinId, Pinned: pinned },
  });
};
export const deleteRecentSearch = (deleteId) => {
  return axiosClient.delete("/RecentSearches/api/RecentSearches/Delete", {
    params: { Id: deleteId },
  });
};
