"use client";

import { GoogleLogin } from "@react-oauth/google";
import { RxCrossCircled } from "react-icons/rx";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState } from "react";

import { useDispatch } from "react-redux";
import { handleGoogleAuth } from "@/utils/googleAuth";
import { appInsights } from "@/utils/appInsights";

const SignUpModal = ({ onClose }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [logoError, setLogoError] = useState(false);

  const handleSuccess = async (credentialResponse) => {
    try {
      await handleGoogleAuth(credentialResponse.credential, dispatch, onClose);
    } catch (error) {
      console.error("Login failed:", error);
      // window.location.reload();
    }
  };

  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl h-auto min-h-62.5 flex flex-col sm:flex-row overflow-hidden animate-fadeIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 transition z-10"
          onClick={onClose}
        >
          <RxCrossCircled size={24} />
        </button>

        {/* Left Section - Logo */}
        <div className="w-full sm:w-1/2 flex items-center justify-center gap-10 p-4 max-sm:mt-7">
          <div className="relative w-62.5 h-62.5 max-sm:w-37.5 max-sm:h-37.5">
            <Image
              fill
              src={
                logoError
                  ? "https://placehold.co/300x300/F0F9FF/0B69FF?text=Logo+Error"
                  : "/assets/DND.png"
              }
              alt="Dos & Don'ts Logo"
              className="object-contain"
              onError={() => setLogoError(true)}
              priority
            />
          </div>
        </div>

        {/* Right Section - Content */}
        <div className="w-full sm:w-1/2 flex flex-col items-center justify-center text-center p-6  max-sm:bg-white bg-gray-50">
          <div className="text-center md:my-5 max-sm:mb-3">
            <p className="text-2xl font-normal text-gray-800 ">Sign in to</p>
            <h1 className="text-2xl font-semibold max- drop-shadow-lg text-gray-900">
              Dos and Don&apos;ts
            </h1>
          </div>

          <div className="space-y-6 flex justify-center flex-col items-center">
            {/* Google Sign In Button - Replace this with your actual GoogleLogin component */}
            <GoogleLogin
              onSuccess={handleSuccess}
              onError={() => {
                appInsights.trackEvent({
                  name: "GoogleLoginFailed",
                  properties: {
                    reason: error.message || "Unknown error"
                  }
                });
              }}
              shape="pill"
              width="280px"
            />

            {/* Info Text */}
            <p className="text-center text-sm text-gray-500 leading-relaxed px-4 max-sm:pb-7">
              By continuing, you agree to our{" "}
              <span
                onClick={() => {
                  router.push("/terms-and-conditions");
                  onClose(false);
                }}
                className="font-semibold underline text-gray-500 hover:text-blue-600 cursor-pointer"
              >
                Terms & Conditions
              </span>{" "}
              and{" "}
              <span
                onClick={() => {
                  router.push("/privacy-policy");
                  onClose(false);
                }}
                className="font-semibold underline text-gray-500 hover:text-blue-600 cursor-pointer"
              >
                Privacy Policy
              </span>
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-gray-200 max-sm:hidden">
            <div className="flex justify-between gap-10">
              <div className="text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-1">
                  <span className="text-2xl">🔒</span>
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  Secure Login
                </div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-1">
                  <span className="text-2xl">⚡</span>
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  Quick Access
                </div>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-1">
                  <span className="text-2xl">🎯</span>
                </div>
                <div className="text-xs text-gray-600 font-medium">
                  Real Reviews
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpModal;
