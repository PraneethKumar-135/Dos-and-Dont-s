"use client";

import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import SignUpButton from "./SignUpButton";
import DropDown from "../dropdown/DropDown";
import SignUpModal from "./SignUpModal";
import { CircleUserRound } from "lucide-react";
import Image from "next/image";

const SignUpPage = () => {
  const [showSignUpModal, setShowSignUpModal] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [imgError, setImgError] = useState(false);

  const user = useSelector((state) => state.authSlice.user);

  const dropdownRef = useRef(null);
  const isValidUser = user && user.FullName && user.ProfilePicture;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <>
      {!isValidUser ? (
        <>
          <SignUpButton onClick={() => setShowSignUpModal(true)} />
          <CircleUserRound
            strokeWidth={1.5}
            size={28}
            className="lg:hidden"
            onClick={() => setShowSignUpModal(true)}
          />
        </>
      ) : (
        <div className="relative" ref={dropdownRef}>
          <div
            className="w-9 h-9 rounded-full border border-gray-200 overflow-hidden cursor-pointer"
            onClick={() => setDropdownOpen((prev) => !prev)}
          >
            <Image
              src={
                imgError || !user.ProfilePicture
                  ? "/assets/fallback-user.png"
                  : user.ProfilePicture
              }
              alt="User"
              width={36}
              height={36}
              className="object-cover"
              onError={() => setImgError(true)}
            />
          </div>

          {dropdownOpen && <DropDown onClose={() => setDropdownOpen(false)} />}
        </div>
      )}

      {showSignUpModal && (
        <SignUpModal onClose={() => setShowSignUpModal(false)} />
      )}
    </>
  );
};

export default SignUpPage;
