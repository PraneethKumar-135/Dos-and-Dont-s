import React from "react";
import { Star } from "lucide-react";

const StarsRatingDisplay = ({ rating, max = 5 }) => {
  const stars = [];

  for (let i = 1; i <= max; i++) {
    if (rating >= i) {
      // Full Star
      stars.push(
        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
      );
    } else if (rating >= i - 0.5) {
      // Half Star (using masking trick)
      stars.push(
        <div key={i} className="relative w-5 h-5">
          {/* Empty star (base) */}
          <Star className="w-5 h-5 text-yellow-400" />
          {/* Yellow half star on top */}
          <Star
            className="w-5 h-5 text-yellow-400 fill-yellow-400 absolute top-0 left-0"
            style={{ clipPath: "inset(0 50% 0 0)" }}
          />
        </div>
      );
    } else {
      // Empty Star
      stars.push(<Star key={i} className="w-5 h-5 text-gray-300" />);
    }
  }

  return <div className="flex items-center space-x-1">{stars}</div>;
};

export default StarsRatingDisplay;
