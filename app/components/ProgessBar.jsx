import React from "react";
import { FaCheck } from "react-icons/fa"; // Import the checkmark icon

const ProgressBar = ({ progress }) => {
  // Ensure the progress value is between 0 and 100
  const normalizedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full bg-gray-200 rounded-full h-2.5 relative">
      <div
        className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out"
        style={{ width: `${normalizedProgress}%` }}
      ></div>
      {/* Round indicator for 50% */}
      {normalizedProgress >= 50 && (
        <div
          className="absolute w-6 h-6 rounded-full bg-blue-600 bottom-[-7px] z-10 flex items-center justify-center"
          style={{ left: "48%", transition: "all 0.5s ease-out" }}
        >
          <FaCheck className="w-5 h-5 border rounded-full p-1" />
        </div>
      )}

      {/* Round indicator for 100% */}
      {normalizedProgress === 100 && (
        <div
          className="absolute w-6 h-6 rounded-full bg-blue-600 bottom-[-7px] z-10 flex items-center justify-center"
          style={{ left: "98%", transition: "all 0.5s ease-out" }}
        >
          <FaCheck className="w-5 h-5 border rounded-full p-1" />
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
