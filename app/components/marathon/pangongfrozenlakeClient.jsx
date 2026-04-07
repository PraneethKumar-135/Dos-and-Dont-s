"use client";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { CircleCheck, CircleX } from "lucide-react";
import {
  FaPhoneAlt,
  FaGlobeAmericas,
  FaFlagCheckered,
  FaRegArrowAltCircleLeft,
} from "react-icons/fa";
import { useRouter } from "next/navigation";

const Pangongfrozenlake = () => {
  const router = useRouter();

  const [tab, setTab] = useState("dos");
  const listRef = useRef(null);

  // ---------- STATIC LEFT DATA ----------
  const place = {
    name: "PANGONG FROZEN LAKE RUN",
    subtitle: "EXTREME COLD • HIGH ALTITUDE • ICE SURFACE",
    image: "/assets/pangong_frozen_marathon.png",
    description:
      "The Pangong Frozen Lake Marathon is a unique, high-altitude endurance event on the frozen surface of Pangong Tso in Ladakh, India, recognized as the world's highest frozen lake marathon, promoting adventure and  climate awareness. Organized by the  Adventure Sports Foundation of Ladakh (ASFL), it's a physically demanding challenge for seasoned runners, offering full, half, and shorter fun runs on the ice with breathtaking Himalayan views and cultural immersion, held in the extreme cold of February.",
  };

  // ---------- STRUCTURED DOS ----------
  const staticDos = [
    {
      section: "BEFORE THE RACE",
      items: [
        "Before the race - Drink 2-3 liters of water per day. ",
        "Undergo medical screening; declare heart, lung, or cold-related conditions",
        "Acclimatize in Leh for 3–4 days minimum",
        {
          title: "Follow the 3-layer rule (NO cotton)",
          subItems: [
            "Base: thermal, moisture-wicking",
            "Mid: insulated (fleece / down)",
            "Outer: windproof & waterproof",
          ],
        },
        "Cover all extremities: balaclava/face mask, insulated gloves (+ liners), thermal socks",
        "Wear winter / trail shoes with ice grip or micro-spikes (recommended)",
        "Carry mandatory cold-safety gear: gloves, thermal cap, whistle, fuel",
        "Eat warm, carb-rich meals; hydrate (warm fluids preferred)",
        "Report early for cold & oxygen checks",
        "Attend the mandatory race briefing",
        "Prepare mentally for extreme cold, wind, and isolation",
      ],
    },
    {
      section: "DURING THE RACE",
      items: [
        "Stay only on the marked course (ice zones are safety-checked)",
        "Maintain a conversational, controlled pace",
        {
          title: "Watch for danger signs",
          subItems: [
            "Excessive shivering",
            "Slurred speech",
            "Confusion / dizziness",
          ],
        },
        "Inform a marshal immediately if you or another runner feels unwell",
        "Keep moving—standing still increases frostbite risk",
        "Fuel frequently",
        "Follow instructions from ice marshals, army, and medical teams",
      ],
    },
    {
      section: "AFTER THE RACE",
      items: [
        "Move immediately to the heated recovery zone",
        "Change into dry, warm clothes without delay",
        "Sip warm fluids & eat within 30 minutes",
        "Report numbness, tingling, or discoloration(fingers, toes, nose, ears)",
        "Rest and avoid exertion for the rest of the day",
        "Undergo post-race medical screeningif advised",
      ],
    },
  ];

  // ---------- STRUCTURED DON’TS ----------
  const staticDonts = [
    {
      section: "BEFORE THE RACE",
      items: [
        "Don’t run if unwell, sleep-deprived, or recently ill",
        "Don’t wear cotton clothing",
        "Don’t underestimate altitude or cold",
        "Don’t skip acclimatization",

        "Do not exert the first two days on entry in Leh",
        "Do not skip meals/starve",
        "Do not take any medications without doctors consultation",
        "Do not smoke and drink at least 48hrs prior to the race.( preferably 2-3 week before race day)",
      ],
    },
    {
      section: "DURING THE RACE",
      items: [
        "Don’t remove gloves, caps, or face coverings",
        "Don’t stop abruptly or sit on the ice",
        "Don’t ignore AMS or hypothermia symptoms",
        "Don’t leave the course or explore the lake",
        "Don’t push or argue with other runners",
        "Don’t use headphones",
        "Don’t override medical or marshal instructions",
        "Don’t race for PBs or competition",
      ],
    },
    {
      section: "AFTER THE RACE",
      items: [
        "Don’t sit or lie down outdoors",
        "Don’t delay changing into dry clothes",
        "Don’t assume numbness is “normal”",
        "Don’t re-enter the course or ice surface",
      ],
    },
  ];

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [tab]);

  return (
    <>
      <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10 flex flex-col items-center px-6 py-2">
        <section className="w-full flex flex-col items-center pt-[10vh] max-md:pt-[15vh] pb-10">
          {/* Container for left and right sections */}
          <aside className=" w-[95%] flex flex-col border border-black  bg-white  rounded-3xl shadow-lg p-5 md:p-8">
            <div className=" gap-10 flex max-md:flex-col">
              {/* LEFT SECTION */}
              <section className="w-1/2 max-md:w-full space-y-6">
                <div className="flex items-center justify-between max-md:flex-col">
                  <aside className="pl-5 space-y-3 md:pt-5 max-md:w-full sm:pl-8">
                    <h1 className="font-semibold text-lg">{place.name}</h1>

                    <p className="text- text-gray-600 tracking-wide mt-1">
                      {place.subtitle}
                    </p>
                  </aside>

                  <Image
                    src={place.image}
                    width={144}
                    height={144}
                    alt="Pangong Frozen Lake Run"
                    className="h-36 w-auto mr-2 mt-2 p-7 ml-5 rounded-md max-md:w-full max-md:h-52 max-sm:h-44 max-md:mr-0"
                  />
                </div>

                <p className="pl-8 mt-3 pr-3 text-gray-700 leading-relaxed max-w-[550px]">
                  {place.description}
                </p>
                {/* RACE DIRECTOR’S FINAL WORD */}
                <div className="pl-8 pr-3 mt-6  bg-blue-50 p-4 rounded-md max-w-[550px]">
                  <h3 className="font-semibold text-sm uppercase text-blue-700 mb-2">
                    RACE DIRECTOR’S FINAL WORD
                  </h3>

                  <p className="text-sm text-gray-700 leading-relaxed mb-2">
                    This is <strong>not just a race</strong>.<br />
                    It is an <strong>expedition on ice</strong> at one of the
                    highest altitudes on Earth.
                  </p>

                  <p className="text-sm text-gray-700 font-medium mt-3 mb-1">
                    Your safety depends on:
                  </p>

                  <ul className="list-disc ml-5 text-sm text-gray-700 space-y-1">
                    <li>Discipline</li>
                    <li>Awareness</li>
                    <li>Respect for nature</li>
                    <li>Trust in the system</li>
                  </ul>
                </div>

                <div className="flex pl-8 items-center gap-4 text-gray-700">
                  <FaPhoneAlt className="text-black" />
                  <span>+91-9682621429</span>
                </div>

                <div className="flex pl-8 items-center gap-4 text-gray-700">
                  <FaGlobeAmericas className="text-black" />
                  <a
                    href="https://pangongfrozenlakemarathon.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View website
                  </a>
                </div>
                {/* Centered Motivation Line */}
              </section>

              {/* RIGHT SECTION */}
              <section className="w-1/2 max-md:w-full max-md:mt-5">
                {/* Tabs */}
                <div className="flex  border-b text-xl">
                  <div
                    className={`flex-1 text-center py-4 cursor-pointer transition-colors
      ${
        tab === "dos"
          ? "border-b-[3px] border-green-500 hover:bg-green-400"
          : "hover:bg-green-300"
      }`}
                    onClick={() => setTab("dos")}
                  >
                    Dos
                  </div>

                  <div
                    className={`flex-1 text-center py-4 cursor-pointer transition-colors
      ${
        tab === "donts"
          ? "border-b-[3px] border-red-500 hover:bg-red-400"
          : "hover:bg-red-300"
      }`}
                    onClick={() => setTab("donts")}
                  >
                    Don&apos;ts
                  </div>
                </div>

                {/* LIST */}
                <div
                  ref={listRef}
                  className="overflow-y-auto max-h-[750px] mt-4 scroll-smooth"
                >
                  {tab === "dos"
                    ? staticDos.map((section, i) => (
                        <div key={i} className="mb-6 px-4">
                          <h3 className="text-green-700 font-semibold text-sm uppercase mb-3">
                            {section.section}
                          </h3>

                          {section.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-3 py-4 border-b border-gray-200 last:border-b-0"
                            >
                              <CircleCheck
                                size={16}
                                className="text-green-600 mt-1 flex-shrink-0"
                              />

                              {typeof item === "string" ? (
                                <p className="text-sm text-gray-800 leading-relaxed">
                                  {item}
                                </p>
                              ) : (
                                <div>
                                  <p className="font-medium text-gray-900 text-sm">
                                    {item.title}
                                  </p>

                                  <ul className="list-disc ml-5 mt-1 text-sm text-gray-700 space-y-1">
                                    {item.subItems.map((sub, sIdx) => (
                                      <li key={sIdx}>{sub}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ))
                    : staticDonts.map((section, i) => (
                        <div key={i} className="mb-6 px-4">
                          <h3 className="text-red-700 font-semibold text-sm uppercase mb-3">
                            {section.section}
                          </h3>

                          {section.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="flex items-start gap-3 py-4 border-b border-gray-200 last:border-b-0"
                            >
                              <CircleX
                                size={16}
                                className="text-red-600 mt-1 flex-shrink-0"
                              />
                              <p className="text-sm text-gray-800 leading-relaxed">
                                {item}
                              </p>
                            </div>
                          ))}
                        </div>
                      ))}
                </div>
              </section>
            </div>
            <div
              className="flex items-center gap-2 text-center
                    text-lg md:text-xl font-bold
                    bg-gradient-to-r from-cyan-500 to-blue-600
                    bg-clip-text text-transparent mt-8 justify-center"
            >
              <FaFlagCheckered className="text-cyan-600" />
              <span>
                Finish strong. Finish safe. Return with stories—not injuries.
              </span>
            </div>
          </aside>
        </section>

        <div className="flex md:hidden w-full px-6 pb-6">
          <button
            onClick={() => router.push("/")}
            className="w-full py-3 rounded-xl font-semibold
               bg-gradient-to-r from-cyan-500 to-blue-600
               text-white
               flex items-center justify-center gap-2
               active:opacity-90 transition"
          >
            <FaRegArrowAltCircleLeft className="text-lg" />
            Go Back Home
          </button>
        </div>
      </div>
    </>
  );
};

export default Pangongfrozenlake;
