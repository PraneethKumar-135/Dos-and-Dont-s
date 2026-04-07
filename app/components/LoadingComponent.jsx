import React from "react";

const LoadingComponent = ({ path = "place" }) => {
  return (
    <div
      className={`w-[90%] border border-black max-sm:h-[80vh] rounded-3xl shadow-lg p-5  animate-pulse bg-white flex max-sm:flex-col max-sm:space-y-4 max-sm:space-x-0 space-x-5 relative ${
        path === "near"
          ? "h-62.5 md:w-full max-md:m-4 max-sm:h-37.5"
          : "h-137.5 "
      }`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-600 max-sm:h-full">
        <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
        <span className={`text-sm font-medium`}>
          {path === "near" ? "Loading near by places..." : "Getting response.."}
        </span>
      </div>
    </div>
  );
};

export default LoadingComponent;
