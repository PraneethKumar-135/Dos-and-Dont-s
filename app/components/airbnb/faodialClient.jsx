"use client";

import React, { useState, useRef, useEffect } from "react";
import { CircleCheck, CircleX } from "lucide-react";
import { FaPhoneAlt } from "react-icons/fa";
import { FaGlobeAmericas } from "react-icons/fa";
import Image from "next/image";

const AirbnbGoa = () => {
  const [tab, setTab] = useState("dos");
  const listRef = useRef(null);

  // ---------- STATIC LEFT DATA ----------
  const place = {
    name: "Faodail BnB – Goa",
    address: " Faodail BNB | Goa | Premium Apartments & Villas",
    image: "/assets/AirbnbGoa.png",

    description:
      "Experience the ultimate luxury with Faodail BNB,showcasing stunning properties that blend modern comfort with Goan charm.  Explore our collection of curated 30+ luxurious properties nestled in Goa, each uniquely designed to provide a perfect blend of comfort and Goan charm.Whether you're visiting solo, with friends, family, a loved one, or your furry companion, Faodail BnB aims to deliver a boutique, best-in-class experience every single time.",
  };

  const staticDos = [
    {
      id: 1,
      do: "Please keep a valid government-issued ID handy and complete the registration form at check-in, as this is required by local regulations. ",
    },
    {
      id: 2,
      do: "Kindly use the self-check-in lockbox code shared 2 hours before arrival—it ensures smooth and contactless entry. ",
    },
    {
      id: 3,
      do: "Please plan your arrival after 2 PM and departure before 10 AM, allowing us enough time to prepare the apartment for the next guest.",
    },
    {
      id: 4,
      do: "We request you to respect neighbors and community guidelines, as this is a peaceful residential complex. Kindly observe quiet hours between 10 PM and 8 AM, so all residents can enjoy a restful environment. ",
    },
    {
      id: 5,
      do: "If you wish to smoke, please do so only on the balcony, helping us keep the apartment fresh for all guests. ",
    },

    {
      id: 6,
      do: "Please ensure only registered guests enter the apartment; this helps us maintain security within the community. If you are expecting visitors, we’d appreciate prior approval so security arrangements can be managed smoothly",
    },
    {
      id: 7,
      do: "You’re welcome to enjoy the pool and gym between 6 AM and 8 PM; following the dress and safety rules helps keep these facilities hygienic and safe for everyone. For safety reasons, children should always be accompanied by an adult in common areas and near swimming pool. ",
    },
    {
      id: 8,
      do: "Please Park your vehicle only in the designated parking spot to avoid inconvenience to other residents. ",
    },
    {
      id: 9,
      do: "We request you to lock the door and carry the keys whenever you step out, ensuring your belongings remain secure. Do allow entry only to registered guests.",
    },
    {
      id: 10,
      do: "Kindly switch off lights, ACs, fans, and conserve water and gas when not in use—small efforts go a long way toward sustainability. ",
    },

    {
      id: 11,
      do: "Please use the clothes-drying stand provided on the balcony to maintain the exterior appearance of the building.",
    },
    {
      id: 12,
      do: "Daily cleaning is available between 10 AM and 4 PM; being present during this time helps our staff clean efficiently and safely. For longer stays, fresh linen and towels are provided every third day to maintain hygiene and comfort.",
    },
    {
      id: 13,
      do: "Basic toiletries are provided at check-in, and additional essentials can be conveniently ordered via Blinkit or Swiggy Instamart. ",
    },
    {
      id: 14,
      do: "We request you to review and acknowledge the liability disclaimer, as all activities during the stay are undertaken under personal discretion. ",
    },
  ];

  const staticDonts = [
    {
      id: 1,
      dont: "Please refrain from any unlawful activities or use of prohibited substances, as this is strictly against community and legal guidelines. ",
    },
    {
      id: 2,
      dont: "We kindly ask that you avoid loud music or disturbances, especially during quiet hours, to maintain a peaceful environment. ",
    },

    {
      id: 3,
      dont: "Smoking inside the apartment or in common areas is not permitted, as it affects air quality and comfort for future guests. ",
    },
    {
      id: 4,
      dont: "We request that unregistered visitors are not allowed without prior approval, helping us maintain safety within the premises.",
    },
    {
      id: 5,
      dont: "Please avoid entering the pool in regular clothing; proper swimwear ensures hygiene and compliance with facility rules. We kindly ask you not to use slippers or outdoor footwear in the gym to keep the space clean and safe for all users. ",
    },

    {
      id: 6,
      dont: "Please do not park in slots other than the one assigned to you, as this may inconvenience other residents and attract penalties. ",
    },

    {
      id: 7,
      dont: "We request you not to misplace the room keys, as replacements require security clearance and incur a charge. ",
    },
    {
      id: 8,
      dont: "Kindly avoid hanging clothes on balcony railings, as this affects the building’s appearance and community guidelines. ",
    },

    {
      id: 9,
      dont: "Please take care to avoid permanent stains on linen and furnishings, as damaged items may need replacement. ",
    },

    {
      id: 10,
      dont: "Dishwashing is not included in daily cleaning, so we request guests to manage this separately",
    },
    {
      id: 11,
      dont: "Kindly avoid leaving the gas unattended after cooking, as a safety precaution. ",
    },

    {
      id: 12,
      dont: "Lastly, we kindly ask you not to assume host liability for injuries or losses during your stay, as personal safety remains the guest’s responsibility. ",
    },
  ];

  const activeList = tab === "dos" ? staticDos : staticDonts;

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [tab]);

  return (
    <>
      <div className="min-h-screen  bg-linear-to-r from-blue-50 via-white to-purple-10 flex flex-col items-center justify-start px-6 py-2">
        <section className="w-full flex justify-center items-center   relative pt-[10vh] max-md:pt-[15vh]">
          <div className="max-md:h-auto  w-[95%] border border-black flex justify-between rounded-3xl shadow-lg  md:p-2 gap-10 max-md:flex-col bg-white">
            {/* LEFT SECTION */}
            <section className="w-1/2 max-md:w-full space-y-6">
              {/* Title + Image Section */}
              <div className="flex pt-5 items-center justify-between max-md:flex-col max-md:w-full">
                {/* TEXT SECTION */}
                <aside className="pl-5 space-y-3 md:pt-5 max-md:w-full sm:pl-8">
                  <h1 className="font-semibold  text-xl">{place.address}</h1>
                </aside>

                {/* IMAGE */}
                <Image
                  src={place.image}
                  alt="Goa"
                  width={144}
                  height={144}
                  className="h-36 w-auto mr-2 mt-2 p-7 ml-5 rounded-md max-md:w-full max-md:h-52 max-sm:h-44 max-md:mr-0"
                />
              </div>

              {/* DESCRIPTION */}
              <p className="pl-8 pr-3 text-gray-700 pt-5 leading-relaxed tracking-wide max-w-137.5">
                {place.description}
              </p>

              {/* PHONE */}
              <div className="flex pl-8 pr-3 items-center text-gray-700 space-x-4">
                <FaPhoneAlt size={20} className="text-black" />
                <span>091 98765 43210</span>
              </div>

              {/* WEBSITE */}
              <div className="flex pl-8 pr-3 items-center text-gray-700 space-x-4">
                <FaGlobeAmericas size={22} className="text-black" />
                <a
                  href="https://www.faodailbnb.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-700"
                >
                  View website
                </a>
              </div>
            </section>

            {/* RIGHT SECTION */}
            {/* RIGHT SECTION – MATCHED WITH DodComponent STYLE */}
            <section className="w-[45%] mb-5 max-md:w-full max-md:h-160 max-md:mt-5">
              {/* Tabs */}
              <section className="w-full flex items-center justify-evenly text-xl font-normal border-b-2">
                <div
                  className={`pb-2 w-full h-full text-center cursor-pointer pt-5 ${
                    tab === "dos"
                      ? "border-b-[3px] border-green-500 hover:bg-green-400"
                      : "hover:bg-green-300"
                  }`}
                  onClick={() => setTab("dos")}
                >
                  Dos
                </div>

                <div
                  className={`pb-2 w-full h-full text-center cursor-pointer pt-5 ${
                    tab === "donts"
                      ? "border-b-[3px] border-red-500 hover:bg-red-400"
                      : "hover:bg-red-300"
                  }`}
                  onClick={() => setTab("donts")}
                >
                  Don&apos;ts
                </div>
              </section>

              {/* List Section - Exactly like DodComponent */}
              <section
                ref={listRef}
                className="flex-1 overflow-y-auto h-full max-h-100 max-md:max-h-137.5 mt-2 py-2 scroll-smooth text-sm font-normal leading-snug "
                style={{ scrollbarWidth: "thin" }}
              >
                <section className="relative space-y-2 ">
                  {activeList.map((item) => (
                    <section
                      key={item.id}
                      className={`flex flex-col items-start justify-between border-b-2 py-5 md:px-4 px-0 ${
                        tab === "dos" ? "border-green-500" : "border-red-300"
                      }`}
                    >
                      {/* Icon + Text */}
                      <div className="flex items-center justify-center space-x-3">
                        {tab === "dos" ? (
                          <CircleCheck
                            size={46}
                            strokeWidth={2}
                            className="w-5 h-5 text-green-600 shrink-0"
                          />
                        ) : (
                          <CircleX
                            size={46}
                            strokeWidth={2}
                            className="w-5 h-5 text-red-600 shrink-0"
                          />
                        )}

                        <p className="text-gray-800 leading-snug text-sm">
                          {tab === "dos" ? item.do : item.dont}
                        </p>
                      </div>
                    </section>
                  ))}
                </section>
              </section>
            </section>
          </div>
        </section>
      </div>
    </>
  );
};

export default AirbnbGoa;
