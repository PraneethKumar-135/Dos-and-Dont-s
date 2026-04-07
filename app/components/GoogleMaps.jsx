"use client";

import { GoogleMap, Marker } from "@react-google-maps/api";
const mapOptions = {
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: false,
  zoomControl: true,
};

const GoogleMapComponent = ({
  searchlocation,
  userLocation = null,
  zoom = null,
}) => {
  return (
    <GoogleMap
      mapContainerStyle={{ width: "100%", height: "100%" }}
      center={searchlocation || userLocation}
      zoom={zoom || 14}
      options={mapOptions}
    >
      <Marker position={searchlocation || userLocation} />
    </GoogleMap>
  );
};

export default GoogleMapComponent;
