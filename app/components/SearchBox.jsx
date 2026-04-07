"use client";
import { useEffect, useRef, useState } from "react";
import { StandaloneSearchBox } from "@react-google-maps/api";
import { useRouter, usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  setDodData,
  setPlaceName,
  setSearchDetails,
  setSearchLocation,
} from "../redux/slice/mapsSlice";
import {
  ArrowLeft,
  MapPin,
  Search,
  X,
} from "lucide-react";
import MessageComponent from "./MessageComponent";
import { getAddress, getStateAndCountry } from "@/utils/locationUtils";
import RecentSearch from "./RecentSearch";
import { appInsights } from "@/utils/appInsights";

const SearchInputBox = ({ userLocation }) => {
  const searchBoxRef = useRef(null);
  const wrapperRef = useRef(null);
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const [placeSelected, setPlaceSelected] = useState(false);
  const [value, setValue] = useState("");
  const [Loading, setLoading] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const pathPlace = pathname.startsWith("/place");
  const placeName = useSelector((state) => state.mapSlice.mapData.searchName);
  const user = useSelector((state) => state.authSlice.user);

  const isRecentSearchActive =
    isSearchFocused && value.trim() === "" && pathname === "/" && user?.email;

  const handleExplore = () => {
    // if (placeSelected) {
    //   setLoading(true);
    //   setTimeout(() => {
    //     setLoading(false);
    //     router.push("/place");
    //   }, 1500);
    // }
  };

  const handlePlacesChanged = () => {
    const places = searchBoxRef.current?.getPlaces();
    if (places && places.length < 0) {
      const place = places[0];
      setValue(place.name);

      const location = place.geometry.location;
      const newCenter = { lat: location.lat(), lng: location.lng() };

      dispatch(setPlaceName(place.name));
      dispatch(setSearchLocation(newCenter));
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
        photos: place.photos?.map((photo) =>
          photo.getUrl({ maxWidth: 400, maxHeight: 300 }),
        ),
        location: newCenter,
        types: place.types,
        place_id: place.place_id,
        state: stateandcountry.state,
        country: stateandcountry.country,
        description:
          place?.editorial_summary?.overview ||
          `${place.name} is a place with its own distinct identity, location, and characteristics`,
      };

      dispatch(setSearchDetails([newPlace]));
      setPlaceSelected(true);
      const formattedName = getAddress(newPlace.address_components, newPlace.name);
      const slug = [formattedName, newPlace.state, newPlace.country]
        .filter(Boolean)
        .join("-")
        .toLowerCase()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");

      setLoading(true);
      // inputRef.current.blur();
      router.push(`/place/${slug}/${place.place_id}`);
    } else {
      console.log("Failed");
      appInsights.trackEvent({
        name: "GoogleSearchFailed",
        properties: {
          reason: "Google SDK Failed"
        }
      });
      // MessageComponent(`No details available for input: '${value}'`);
    }
  };

  const clearInput = () => {
    router.push("/");
    setPlaceSelected(false);
    setLoading(false);
    setValue("");
    localStorage.removeItem("placeName");
    dispatch(setDodData({}));
  };

  useEffect(() => {
    if (pathPlace && placeName) {
      setValue(placeName);
      setPlaceSelected(true);
    }
  }, [placeName, pathPlace]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <StandaloneSearchBox
      onLoad={(ref) => {
        searchBoxRef.current = ref;
        if (userLocation) {
          const bounds = new window.google.maps.LatLngBounds();
          bounds.extend(userLocation);
          ref.setBounds(bounds);
        }
        if (pathPlace) {
          const savedPlace = localStorage.getItem("placeName");
          if (savedPlace && value) {
            // inputRef.current.value = savedPlace;
            setValue(savedPlace);
            setPlaceSelected(true);
          }
        }
      }}
      onPlacesChanged={handlePlacesChanged}
    >
      <div
        ref={wrapperRef}
        className={`relative mx-auto transition-all duration-300 ${pathPlace
          ? `w-100 max-xl:w-[90%]`
          : `mb-20 w-160 max-lg:w-lg max-md:w-[95%] max-md:mb-10`
          } `}
      >
        <div
          className={`relative transform transition-all duration-300 ${isSearchFocused ? "scale-105" : "scale-100"
            }`}
        >
          {!pathPlace && (
            <div className="absolute inset-0 bg-linear-to-r from-blue-400 to-purple-400 rounded-2xl blur opacity-20"></div>
          )}
          <div
            className={`relative bg-white py-2   ${pathPlace
              ? `rounded-full shadow-md border border-gray-400 `
              : `rounded-2xl shadow-2xl`
              }`}
          >
            <div
              className={`flex items-center ${pathPlace ? "gap-1 mr-3" : ""}`}
            >
              <ArrowLeft
                className={`w-6 h-6 ${pathPlace ? "text-black w-[7%]" : "text-gray-400"
                  } ml-4 ${isRecentSearchActive ? "lg:hidden" : "hidden"} cursor-pointer`}
                onClick={() => {
                  setIsSearchFocused(false);
                }}
              />
              <MapPin
                className={`w-6 h-6 ${pathPlace ? "text-black w-[7%]" : "text-gray-400"
                  } ml-4 ${isRecentSearchActive ? "max-lg:hidden" : "block"}`}
              />
              <input
                type="text"
                // defaultValue=""
                id="searchplaces"
                placeholder="Search tourist spots, hotels, airports and more ..."
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className={`flex-1 text-base md:text-lg outline-none bg-transparent placeholder-gray-400 ${pathPlace
                  ? "px-2 max-md:px-3 w-full"
                  : "px-4 py-3 max-md:px-3 max-md:py-2 "
                  }`}
              />
              {/* ✅ Loading Spinner */}
              {Loading && !pathPlace && (
                <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mr-4 lg:hidden"></div>
              )}
              {!pathPlace && (
                <button
                  onClick={handleExplore}
                  className="max-md:w-28 mr-2 bg-linear-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 max-sm:px-3 rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-all duration-300 flex items-center space-x-2 font-medium max-lg:hidden"
                >
                  {!Loading && <Search className="w-5 h-5" />}
                  <span>Explore</span>
                  {Loading && (
                    <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  )}
                </button>
              )}
              {pathPlace && placeSelected && (
                <X
                  onClick={clearInput}
                  className={` text-black cursor-pointer w-[9%]`}
                  size={25}
                  strokeWidth={2}
                />
              )}
            </div>
            {isRecentSearchActive && (
              <div
                className="overflow-y-auto"
                style={{
                  maxHeight: "calc(100vh - 200px)",
                  scrollbarWidth: "thin" // adjust this value
                }}
              >
                <RecentSearch
                  setloading={setLoading}
                  setIsSearchFocused={setIsSearchFocused}
                  setValue={setValue}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </StandaloneSearchBox>
  );
};

export default SearchInputBox;
