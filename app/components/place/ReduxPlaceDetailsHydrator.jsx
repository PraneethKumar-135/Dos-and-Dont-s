"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setPlaceName, setSearchLocation } from "@/redux/slice/mapsSlice";

export default function ReduxPlaceDetailsHydrator({ place }) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (place) {
      dispatch(setPlaceName(place.name));
      dispatch(setSearchLocation(place.location));
    }
  }, [place, dispatch]);

  return null; // invisible component
}
