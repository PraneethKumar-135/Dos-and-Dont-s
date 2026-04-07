import React from "react";

const SignUpButton = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 text-white px-6 py-2 rounded-full border hover:text-gray-300 text-center max-lg:hidden"
    >
      Sign in
    </button>
  );
};

export default SignUpButton;
