import {
  deleteSearch,
  setRecentSearch,
  updatePin,
} from "@/redux/slice/recentSearchSlice";
import { getPlaceDetails } from "@/services/external/google.client";
import {
  deleteRecentSearch,
  getRecentSearch,
  putRecentSearchPinned,
} from "@/services/internal/recentsearchservices";
import { getAddress } from "@/utils/locationUtils";
import { CircleAlert, MapPin, Pin, X } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const RecentSearch = ({ setloading, setIsSearchFocused, setValue }) => {
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const recentsearch = useSelector(
    (state) => state.recentSearchSlice.recentSearch,
  );

  const handleRecentSearch = async (item, data) => {
    if (item === "Place") {
      setValue(data.name);
      setloading(true);
      setIsSearchFocused(false);
      try {
        const place = await getPlaceDetails(
          data.placeId,
          dispatch,
          router.push,
        );
        const formattedName = getAddress(place.address_components, place.name);
        const slug = [formattedName, place.state, place.country]
          .filter(Boolean)
          .join("-")
          .toLowerCase()
          .replace(/[^\w\s-]/g, "")
          .replace(/\s+/g, "-");

        router.push(`/place/${slug}/${place.place_id}`);
      } catch (error) {
        console.error("Error fetching place:", error);
      }
    } else if (item === "Pinned" || item === "UnPinned") {
      const pinnedCount = recentsearch.filter((search) => search.pinned).length;

      if (!data.pinned && pinnedCount >= 3) {
        alert("You can only pin up to 3 Places.");
        return;
      }
      try {
        const response = await putRecentSearchPinned(
          data.id,
          item === "Pinned" ? false : true,
        );
        if (response) {
          dispatch(updatePin(data));
          setIsSearchFocused(true);
        }
      } catch (error) {
        console.error("Error posting vote:", error);
      }
    } else if (item === "Delete") {
      try {
        const response = await deleteRecentSearch(data.id);
        if (response) {
          dispatch(deleteSearch(data.id));
          setIsSearchFocused(true);
        }
      } catch (error) {
        console.error("Error posting vote:", error);
      }
    }
  };

  const sortedRecentSearches = Array.isArray(recentsearch)
    ? [...recentsearch].sort((a, b) => Number(b.pinned) - Number(a.pinned))
    : [];

  useEffect(() => {
    if (pathname !== "/" && recentsearch) return;

    const fetchrecentsearch = async () => {
      try {
        const response = await getRecentSearch(5);

        dispatch(setRecentSearch(response));
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchrecentsearch();
  }, [pathname]);

  return (
    <div className="mt-5 mx-5">
      {isLoading ? (
        <div className="h-30 inset-0 flex items-center justify-center rounded-2xl">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : sortedRecentSearches.length > 0 ? (
        sortedRecentSearches.map((data, index) => (
          <section
            key={index}
            className="flex justify-between items-center w-full border border-gray-300 rounded-lg shadow-md hover:shadow-xl mb-2 px-2 h-16"
          >
            <aside
              onClick={() => handleRecentSearch("Place", data)}
              className="flex gap-3 items-center cursor-pointer"
            >
              <MapPin className="mb-2 text-gray-400 shrink-0" size={20} />
              <span className="">
                <p className="text-left font-semibold line-clamp-1">
                  {data.name}
                </p>
                <p className="text-[8px] text-left font-extralight line-clamp-1">
                  {data.formattedAddress}
                </p>
              </span>
            </aside>
            <aside className="flex items-center gap-3 cursor-pointer pr-1">
              <button
                title="Pin"
                className={`cursor-pointer rotate-45 ${data.pinned ? `text-blue-600 ` : ``}`}
              >
                <Pin
                  onClick={() =>
                    handleRecentSearch(
                      data.pinned ? "Pinned" : "UnPinned",
                      data,
                    )
                  }
                  fill={data.pinned ? "currentColor" : "none"}
                  className={`${data.pinned ? "text-blue-600" : "text-gray-600"}`}
                  size={22}
                />
              </button>
              <button
                title="Delete"
                className="cursor-pointer hover:text-red-600"
              >
                <X
                  size={20}
                  onClick={() => handleRecentSearch("Delete", data)}
                />
              </button>
            </aside>
          </section>
        ))
      ) : (
        <div className="py-5 flex flex-col items-center justify-center text-black/40 text-xl gap-2 rounded-2xl">
          <CircleAlert size={25} />
          No Searches Found
        </div>
      )}
    </div>
  );
};

export default RecentSearch;
