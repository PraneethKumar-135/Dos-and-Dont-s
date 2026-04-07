"use client";

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Image from "next/image";

const AccountInfo = () => {
  const user = useSelector((state) => state.authSlice.user);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Personal Info");

  const tabs = ["Personal Info"];

  // Redirect if no user
  useEffect(() => {
    if (!user) {
      router.replace("/"); // Redirect to home if no user
    }
  }, [user, router]);

  if (!user) return null; // Prevent rendering until redirect happens

  return (
    <div className="bg-linear-to-r from-blue-50 via-white to-purple-10 font-sans text-gray-800 pb-8">
      {/* HEADER SECTION */}
      <div className="bg-linear-to-r from-blue-50 via-white to-purple-10 rounded-lg shadow-lg mx-auto mb-8">
        {/* Cover Photo */}

        <div className="relative w-full h-48 rounded-t-lg bg-linear-to-r from-blue-50 via-white to-purple-10 flex items-center justify-center">
          {/*
          <button className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-semibold py-2 px-4 rounded-full shadow-md transition duration-300 ease-in-out">
            Add cover photo
          </button>
          */}
        </div>

        {/* Profile Info */}
        <div className="relative p-6">
          <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-24">
            <div className="relative w-40 h-40 md:w-48 md:h-48">
              <Image
                src={user?.ProfilePicture || "/assets/fallback-user.png"}
                alt="Profile"
                fill
                className="rounded-full object-cover border-4 border-white shadow-xl"
                onError={(e) => {
                  e.currentTarget.src = "/assets/fallback-user.png";
                }}
              />
            </div>
          </div>

          <div className="pt-24 flex flex-col items-center">
            {/*
            <div className="w-full flex justify-end items-center">
              <span className="text-gray-500 hover:underline cursor-pointer text-sm font-medium mr-4">
                Edit profile
              </span>
            </div>
            */}
            {/*
            <div className="flex justify-center w-full mt-4 space-x-8">
              <div className="text-center">
                <p className="font-bold text-xl">0</p>
                <p className="text-sm text-gray-500">Contributions</p>
              </div>
            </div>
            */}
          </div>
        </div>

        {/* Tabs */}
        <div className="border-t border-gray-200 mt-6 pt-4">
          <ul className="flex justify-center space-x-6 overflow-x-auto whitespace-nowrap px-4 pb-2">
            {tabs.map((tab) => (
              <li
                key={tab}
                className={`cursor-pointer pb-2 font-medium ${
                  activeTab === tab
                    ? "border-b-2 border-green-500 text-green-500"
                    : "text-gray-500 hover:text-gray-800"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Account Info Form */}
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-5xl mx-auto my-10">
        <h1 className="text-3xl font-semibold mb-6 border-b-2 border-green-500 pb-2">
          Account Info
        </h1>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Full name</label>
            <input
              type="text"
              className="w-full border border-gray-400 rounded-md p-2"
              value={user?.FullName || ""}
              readOnly
              disabled
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                First name
              </label>
              <input
                type="text"
                className="w-full border border-gray-400 rounded-md p-2"
                value={user?.FirstName || user?.given_name || ""}
                readOnly
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Last name
              </label>
              <input
                type="text"
                className="w-full border border-gray-400 rounded-md p-2"
                value={user?.LastName || user?.family_name || ""}
                readOnly
                disabled
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">E-mail</label>
            <input
              type="email"
              className="w-full border border-gray-400 rounded-md p-2"
              value={user?.email || ""}
              readOnly
              disabled
            />
          </div>
        </form>
      </div>
    </div>
  );
};

export default AccountInfo;
