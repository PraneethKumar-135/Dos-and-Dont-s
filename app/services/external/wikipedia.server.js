import axios from "axios";

export const getwikipediaData = (placeName) => {
  const placeData = axios.get(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
      placeName
    )}`,
    {
      headers: {
        "User-Agent": "DosAndDonts/1.0 (https://dos-and-donts.com)",
      },
    }
  );
  return placeData.then((response) => {
    if (response.status === 200) {
      return response.data;
    } else {
      throw new Error("Failed to fetch Wikipedia data");
    }
  });
};
