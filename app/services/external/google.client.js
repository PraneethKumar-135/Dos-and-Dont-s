import { setPlaceName, setSearchDetails, setSearchLocation } from "@/redux/slice/mapsSlice";
import { addFetchedId, setNearByplacedetails } from "@/redux/slice/nearbySlice";
import { appInsights } from "@/utils/appInsights";
import { getStateAndCountry } from "@/utils/locationUtils";

export const getPlaceDetails = (
  placeId,
  dispatch,
  navigate,
  fallback = false,
) => {
  return new Promise((resolve, reject) => {
    const service = new window.google.maps.places.PlacesService(
      document.createElement("div"),
    );

    const request = {
      placeId,
      fields: [
        "name",
        "formatted_address",
        "geometry",
        "rating",
        "user_ratings_total",
        "website",
        "formatted_phone_number",
        "types",
        "plus_code",
        "address_components",
        "photos",
      ],
    };

    service.getDetails(request, (place, status) => {
      if (
        status === window.google.maps.places.PlacesServiceStatus.OK &&
        place
      ) {
        const location = place.geometry.location;
        const newCenter = { lat: location.lat(), lng: location.lng() };
        const stateandcountry = getStateAndCountry(place.address_components);

        const newPlace = {
          address_components: place.address_components,
          name: place.name,
          formatted_address: place.formatted_address,
          rating: place.rating,
          user_ratings_total: place.user_ratings_total,
          website: place.website,
          formatted_phone_number: place.formatted_phone_number,
          plus_code: place.plus_code,
          photos: place.photos?.map((p) => p.getUrl()),
          location: newCenter,
          types: place.types,
          place_id: placeId,
          state: stateandcountry.state,
          country: stateandcountry.country,
          description:
            place?.editorial_summary?.overview ||
            `${place.name} is a place with its own distinct identity`,
        };

        if (fallback) {
          dispatch(setNearByplacedetails(newPlace));
          dispatch(addFetchedId(placeId));
        } else {
          dispatch(setPlaceName(place.name));
          dispatch(setSearchLocation(newCenter));
          dispatch(setSearchDetails([newPlace]));
        }

        resolve(newPlace); // 👈 return data
      } else {
        appInsights.trackEvent({
          name: "GoogleSearchFailed",
          properties: {
            reason: "Google SDK Failed"
          }
        });
        reject(status);
      }
    });
  });
};
