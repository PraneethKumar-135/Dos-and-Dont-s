
import React, { useState } from "react";

const MessageComponent = ({ Message, setShowMessage }) => {
  const [visible, setVisible] = useState(true);

  // Auto-hide after 5s using CSS animation end
  const handleAnimationEnd = () => {
    setVisible(false);
    setShowMessage(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed top-16 max-sm:top-32 left-0 max-sm:left-8 w-full max-sm:w-[80%] flex justify-center z-[60]">
      <div className="bg-white text-black px-6 py-2 rounded-md border w-[90%] md:w-[400px] relative shadow-sm">
        <p className="font-normal text-center">{Message}</p>
        <div className="h-1 bg-blue-300 rounded mt-1 overflow-hidden">
          <div
            className="h-1 bg-white animate-progress"
            onAnimationEnd={handleAnimationEnd}
          />
        </div>
      </div>
    </div>
  );
};

export default MessageComponent;
