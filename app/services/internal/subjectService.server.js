import axiosServerInstance from "../http/axios.server";
import { cookies } from "next/headers";

export const getDodInformationServer = async (
  place_id,
  placeName,
  country,
  state,
  name,
  address,
) => {
  const cookieStore = cookies();
  const token = (await cookieStore).get("access_token");
  const response = await axiosServerInstance.get("/Subject/api/Subject", {
    params: {
      PlaceId: place_id,
      subjectName: placeName,
      country: country,
      state: state,
      isVoteDetail: false,
      Name: name,
      FormattedAddress: address,
    },
    headers: {
      ...(token && { Authorization: token.value }),
      Origin: process.env.NEXT_PUBLIC_APP_URL,
    },
  });
  return response;
};
