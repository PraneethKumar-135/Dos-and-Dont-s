"use client";

import { useState } from "react";

const DodTabsClient = ({ dos, donts }) => {
  const [activeTab, setActiveTab] = useState("dos");

  return (
    <section className="w-1/2 max-md:w-full max-md:mt-5">
      <section className="flex border-b-2 border-gray-200 text-xl">
        <button
          onClick={() => setActiveTab("dos")}
          className={`w-full pt-5 pb-2 ${
            activeTab === "dos"
              ? "border-b-[3px] border-green-500"
              : "hover:bg-green-300"
          }`}
        >
          Dos
        </button>

        <button
          onClick={() => setActiveTab("donts")}
          className={`w-full pt-5 pb-2 ${
            activeTab === "donts"
              ? "border-b-[3px] border-red-500"
              : "hover:bg-red-300"
          }`}
        >
          Don&apos;ts
        </button>
      </section>

      <section
        className="flex-1 overflow-y-auto h-full max-lg:max-h-150 max-xl:max-h-187.5 max-h-100 mt-2 py-2 max-md:pr-3 scroll-smooth text-sm font-normal leading-snug"
        style={{ scrollbarWidth: "thin" }}
      >
        <div className={activeTab === "dos" ? "block" : "hidden"}>{dos}</div>
        <div className={activeTab === "donts" ? "block" : "hidden"}>
          {donts}
        </div>
      </section>
    </section>
  );
};

export default DodTabsClient;
