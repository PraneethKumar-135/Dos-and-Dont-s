import { getStateAndCountry } from "@/utils/locationUtils";

export async function getPlaceDetailsServer(placeId) {
  const key = process.env.GOOGLE_MAPS_SERVER_KEY;

  if (!key) {
    console.error("[Google Places][SERVER] ❌ Missing API key");
    throw new Error("GOOGLE_MAPS_SERVER_KEY is not defined");
  }

  const url =
    `https://maps.googleapis.com/maps/api/place/details/json` +
    `?place_id=${placeId}` +
    `&fields=name,formatted_address,geometry,rating,user_ratings_total,website,formatted_phone_number,types,plus_code,address_components,photos` +
    `&key=${key}`;

  const res = await fetch(url, {
    next: { revalidate: 86400 }, // cache for SEO
  });

  if (!res.ok) {
    console.error("[Google Places][SERVER] ❌ HTTP error", {
      placeId,
      status: res.status,
      statusText: res.statusText,
    });

    throw new Error(`HTTP ${res.status}`);
  }

  const json = await res.json();

  if (json.status !== "OK") {
    console.error("[Google Places][SERVER] ❌ Google API error", {
      placeId,
      status: json.status,
      error_message: json.error_message,
    });

    throw new Error(json.status);
  }

  const place = json.result;
  const stateandcountry = getStateAndCountry(place.address_components);

  return {
    place_id: placeId,
    name: place.name,
    formatted_address: place.formatted_address,
    rating: place.rating,
    user_ratings_total: place.user_ratings_total,
    website: place.website,
    formatted_phone_number: place.formatted_phone_number,
    plus_code: place.plus_code,
    types: place.types,
    address_components: place.address_components,
    photos: place.photos?.map(
      (p) =>
        `https://maps.googleapis.com/maps/api/place/photo?maxwidth=800&photo_reference=${p.photo_reference}&key=${key}`,
    ),
    location: {
      lat: place.geometry.location.lat,
      lng: place.geometry.location.lng,
    },
    state: stateandcountry.state,
    country: stateandcountry.country,
    description:
      place?.editorial_summary?.overview ||
      `${place.name} is a place with its own distinct identity, location, and characteristics`,
  };
}
