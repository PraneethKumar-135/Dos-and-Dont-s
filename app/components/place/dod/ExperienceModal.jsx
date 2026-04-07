import { addReview } from "@/redux/slice/reviewsSlice";
import { postDoInformation, postDontInformation } from "@/services/internal";
import Image from "next/image";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const ExperienceModal = ({ onClose, activeTab, subjectId, statusTypeId }) => {
  const [experience, setExperience] = useState("");
  const [charLimitError, setCharLimitError] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const maxLength = 150;

  const dispatch = useDispatch();
  const tab = activeTab;
  const placeName = useSelector((state) => state.mapSlice.mapData.searchName);
  const user = useSelector((state) => state.authSlice.user);
  const placedetails = useSelector(
    (state) => state.mapSlice.selectedPlaceDetails
  );

  const handlePost = async () => {
    const trimmed = experience.trim();
    if (!trimmed) return;

    const payload =
      tab === "dosDtoList"
        ? {
            subjectId: subjectId,
            statusTypeId: statusTypeId,
            isUserInput: true,
            do: trimmed,
          }
        : {
            subjectId: subjectId,
            statusTypeId: statusTypeId,
            isUserInput: true,
            dont: trimmed,
          };

    try {
      let response;
      if (tab === "dosDtoList") {
        response = await postDoInformation(payload);
      } else {
        response = await postDontInformation(payload);
      }
      dispatch(addReview({ tab, review: response }));
      setExperience("");
      setShowSuccessMessage(true);
      setTimeout(() => {
        setShowSuccessMessage(false);
        onClose();
      }, 1000);
    } catch (error) {
      console.error("API Error:", error);
    }
  };

  return (
    <div className="">
      <div
        className="fixed inset-0 z-60 flex items-center justify-center w-full bg-black bg-opacity-50"
        onClick={onClose}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="bg-white w-full h-full md:h-[90vh] md:max-w-5xl md:rounded-lg md:flex md:flex-row flex-col overflow-y-auto"
        >
          {/* LEFT: Text + Image */}
          <div className="w-full md:w-2/5 bg-[#f5f5f5] flex flex-col justify-start items-center md:px-5 py-4 space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#374151] ml-10 mb-6 text-left w-full">
              Share your, <br />
              {tab === "dosDtoList" ? "Do's" : "Don'ts"} for this place
            </h2>

            <div className="w-full max-w-xs p-3 bg-[#f5f5f5] rounded shadow-sm relative">
              {placedetails &&
                placedetails.map((place, placekey) => (
                  <Image
                    fill
                    src={place.photos[0]}
                    alt="Location"
                    key={placekey}
                    className="rounded shadow-md object-cover w-[320px] h-55"
                  />
                ))}
              <h1 className="font-semibold text-[#374151] text-xl mt-2">
                {placeName}
              </h1>
              <p className="text-[#374151] text-sm text-justify mt-1">
                {placedetails?.[0]?.formatted_address}
              </p>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div className="w-full md:w-3/5 px-6 py-8 md:px-10 md:py-12 relative">
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 text-3xl font-bold hover:text-black transition"
            >
              &times;
            </button>

            {/* Place Name */}
            <h1 className="text-center text-xl font-semibold text-[#374151] mb-8">
              {placeName}
            </h1>

            {/* User Info */}
            <div className="flex items-center mb-6 space-x-4">
              {user?.picture ? (
                <Image
                  src={user.picture || "/assets/fallback-user.png"}
                  alt="User"
                  className="w-12 h-12 rounded-full object-cover"
                  onError={(e) => {
                    e.target.onerror = null; // prevent infinite loop
                    e.target.src = "/assets/fallback-user.png"; // your downloaded fallback
                  }}
                />
              ) : (
                <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {user?.name ? user.name.charAt(0).toUpperCase() : "G"}
                </div>
              )}

              <div>
                <p className="text-gray-800 font-semibold">
                  {user?.name || "Guest"}
                </p>
                <p className="text-[#374151] text-sm">
                  Posting publicly across DoD
                </p>
              </div>
            </div>

            {/* Success Message */}

            {/* Text Area */}
            <label className="text-sm font-semibold mt-8 block mb-3">
              {tab === "dosDtoList"
                ? "What’s one helpful Do's you'd recommend here?"
                : "What’s one Don’t visitors should avoid?"}
            </label>

            <textarea
              value={experience}
              onChange={(e) => {
                const value = e.target.value;
                if (value.length <= maxLength) {
                  setExperience(value);
                  setCharLimitError(false);
                } else {
                  setCharLimitError(true);
                }
              }}
              placeholder="Share details of your own experience of this place"
              className="w-full mt-2 h-32 border border-gray-400 rounded-md p-4 text-sm text-[#374151] bg-[#f5f5f5] resize-none focus:outline-none focus:ring-2 focus:ring-gray-700"
            />

            {/* Character count */}
            <div className="flex justify-between text-xs mt-1">
              {charLimitError ? (
                <span className="text-red-500 font-medium">
                  Max {maxLength} characters
                </span>
              ) : (
                <span />
              )}
              <span className="text-gray-400">
                {experience.length}/{maxLength}
              </span>
            </div>

            {/* Post Button */}
            {experience.trim() && (
              <div className="flex justify-end mt-6">
                <button
                  onClick={handlePost}
                  className="w-full mt-5 py-2 rounded-full font-semibold text-sm transition border border-gray-400 bg-gray-700 text-white"
                >
                  POST
                </button>
              </div>
            )}

            {showSuccessMessage && (
              <div className="bg-green-100 text-green-800 p-3 rounded-md text-sm font-semibold mb-4 text-center">
                Thank you! Your experience has been shared.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperienceModal;
