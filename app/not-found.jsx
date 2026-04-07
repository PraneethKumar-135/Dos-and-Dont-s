"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import "./globals.css";

const NotFound = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  // const searchParams = useSearchParams();
  // const type = searchParams.get("type");

  // const message = type === "api" ? "" : "OOPPS! Page Not Found";
  const message = "OOPPS! Page Not Found";

  const handleNavigation = () => {
    setLoading(true);
    setTimeout(() => {
      router.push("/");
    }, 1000);
  };

  return (
    <div className="bg-linear-to-r from-blue-50 via-white to-purple-10 flex flex-col justify-between items-center min-h-screen text-center px-4 pb-4 max-md:justify-evenly">
      <Image
        src="/assets/PageNotFound.svg"
        width={100}
        height={100}
        alt="Not Found"
        className=" w-2/5"
      />

      <h1
        className={`font-[Rubik] not-italic font-semibold text-[17px] leading-8.5 text-center tracking-[4px] uppercase text-[#565872]`}
      >
        {message}
      </h1>

      <button
        onClick={handleNavigation}
        disabled={loading}
        className={`flex items-center ${
          loading ? `justify-between` : `justify-center`
        } gap-2 px-4 py-2 w-[15%] hover:w-[15.5%] max-md:w-[40%] max-md:hover:w-[40.5%] bg-black text-white rounded-full border hover:border-black transition-all`}
      >
        Go Home
        {loading && (
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        )}
      </button>
    </div>
  );
};

export default NotFound;
