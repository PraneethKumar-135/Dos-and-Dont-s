"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setNearByPlaces } from "../../redux/slice/nearbySlice";
import useUserLocation from "../../hooks/userLocation";
import OopsComponent from "../OopsComponent";
import { useRouter } from "next/navigation";
import {
  setPlaceName,
  setSearchDetails,
  setSearchLocation,
} from "../../redux/slice/mapsSlice";
import Image from "next/image";
import { getPlaceDetails } from "@/services/external/google.client";
import Carousel from "@/components/Carousel";
import { getAddress } from "@/utils/locationUtils";

const NearbyPopularPlaces = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const userLocation = useUserLocation();

  const [error, setError] = useState(null);
  const [placesPerPage, setPlacesPerPage] = useState(1);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fetchedIdInternal, setFetchedIdInternal] = useState([]);
  const [loadingPlaceId, setLoadingPlaceId] = useState(null);

  const places = useSelector((state) => state.places.nearbyplaces);
  const nearbyplacesdetails = useSelector(
    (state) => state.places.nearbyplacesdetails,
  );
  const fetchedIds = useSelector((state) => state.places.fetchedIds);

  useEffect(() => {
    if (places && places.length > 0) return;
    if (!window.google || !userLocation) return;

    const service = new window.google.maps.places.PlacesService(
      document.createElement("div"),
    );
    const request = {
      query: "popular places",
      location: new window.google.maps.LatLng(
        userLocation.lat,
        userLocation.lng,
      ),
      radius: 5000,
    };

    service.textSearch(request, (results, status) => {
      if (status === window.google.maps.places.PlacesServiceStatus.OK) {
        const formatted = results.slice(0, 12).map((place) => ({
          place_id: place.place_id,
          name: place.name,
          rating: place.rating,
          user_ratings_total: place.user_ratings_total,
          formatted_address: place.formatted_address,
          photos: place.photos
            ? place.photos.map((photo) =>
                photo.getUrl({ maxWidth: 400, maxHeight: 300 }),
              )
            : [],
        }));

        dispatch(setNearByPlaces(formatted));
      } else {
        console.warn("TextSearch failed:", status);
        setError("Oops! Something went wrong while loading places.");
      }
    });
  }, [userLocation, places, dispatch]);

  useEffect(() => {
    if (places.length === 0) return;
    const visiblePlaces = places.slice(
      currentIndex,
      currentIndex + placesPerPage,
    );
    visiblePlaces.forEach((place) => {
      if (
        !fetchedIds.includes(place.place_id) &&
        !fetchedIdInternal.includes(place.place_id)
      ) {
        // Optimised for slow redux updates
        setFetchedIdInternal((prev) => [...prev, place.place_id]);
        console.log("Fetching details for:", place.name);
        getPlaceDetails(place.place_id, dispatch, router.push, true);
      }
    });
  }, [
    currentIndex,
    places,
    fetchedIds,
    dispatch,
    router,
    placesPerPage,
    fetchedIdInternal,
  ]);

  const handlePlaceClick = (placeId) => {
    setLoadingPlaceId(placeId);
    const data = nearbyplacesdetails.find((d) => d.place_id === placeId);
    if (!data) return;

    dispatch(setPlaceName(data.name));
    dispatch(setSearchLocation(data.location));
    dispatch(setSearchDetails([data]));
    const formattedName = getAddress(data.address_components, data.name);
    const slug = [formattedName, data.state, data.country]
      .filter(Boolean)
      .join("-")
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    router.push(`/place/${slug}/${data.place_id}`);
  };

  if (error) return <OopsComponent text={error} />;
  if (!places.length) return null;

  return (
    <Carousel
      onIndexChange={setCurrentIndex}
      onPerPageChange={setPlacesPerPage}
    >
      {places.map((place) => {
        const detail = nearbyplacesdetails.find(
          (d) => d.place_id === place.place_id,
        );
        const photoUrl = detail?.photos?.[0];

        return (
          <div
            key={place.place_id}
            onClick={() => !loadingPlaceId && handlePlaceClick(place.place_id)}
          >
            {loadingPlaceId && (
              <div className="absolute z-10 inset-0 flex items-center justify-center bg-black/10 rounded-3xl">
                <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            <div className="relative w-full h-40">
              <Image
                src={photoUrl ? photoUrl : "/assets/Spinner.svg"}
                alt={place.name}
                fill
                className="rounded-md object-cover"
                unoptimized
              />
            </div>

            <h2 className="font-bold mt-2">{place.name}</h2>
            <p className="text-sm text-gray-600">{place.formatted_address}</p>
            <p className="text-yellow-500">
              ⭐ {place.rating} ({place.user_ratings_total} reviews)
            </p>
          </div>
        );
      })}
    </Carousel>
  );
};

export default NearbyPopularPlaces;
