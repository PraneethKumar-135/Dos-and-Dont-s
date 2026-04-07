"use client";

import { useState } from "react";
import { Sparkles, CheckCircle, XCircle } from "lucide-react";

const WebsiteDosAndDontsClient = () => {
  const [tabChange, setTabChange] = useState("dosDtoList");

  const isDos = tabChange === "dosDtoList";

  return (
    <>
      <div className="bg-linear-to-r from-blue-50 via-white to-purple-50 min-h-screen flex flex-col">
        {/* Floating Icon + Title */}
        <div className="flex flex-col items-center mt-6">
          <div
            className={`relative w-14 h-14 rounded-full flex items-center justify-center mb-3 ${
              isDos ? "bg-green-100" : "bg-red-100"
            }`}
          >
            {isDos ? (
              <CheckCircle className="w-8 h-8 text-green-500" />
            ) : (
              <XCircle className="w-8 h-8 text-red-500" />
            )}
            <div className="absolute inset-0 rounded-full bg-linear-to-r from-green-200 to-green-300 opacity-30 blur-lg" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent py-3 flex gap-3 items-center justify-center">
            Website Dos & Don&apos;ts
          </h2>
        </div>

        {/* Main Card Container */}
        <main className="flex flex-col items-center flex-1 px-6 py-12">
          <section className="max-w-4xl w-full bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 border border-white/50">
            {/* Tabs */}
            <section className="flex justify-center mb-8 gap-4">
              <div
                className={`px-6 py-2 rounded-t-lg cursor-pointer font-semibold ${
                  tabChange === "dosDtoList"
                    ? "bg-green-100 text-green-700 border-b-4 border-green-500"
                    : "bg-green-50 text-green-600 hover:bg-green-100"
                }`}
                onClick={() => setTabChange("dosDtoList")}
              >
                Dos
              </div>
              <div
                className={`px-6 py-2 rounded-t-lg cursor-pointer font-semibold ${
                  tabChange === "dontsDtoList"
                    ? "bg-red-100 text-red-700 border-b-4 border-red-500"
                    : "bg-red-50 text-red-600 hover:bg-red-100"
                }`}
                onClick={() => setTabChange("dontsDtoList")}
              >
                Don&apos;ts
              </div>
            </section>

            {/* Content */}
            <div className="space-y-4 text-gray-700 text-lg leading-relaxed">
              {tabChange === "dosDtoList" && (
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Take a quick peek at the Dos and Don’ts before stepping out
                    — you can thank us later.
                  </li>
                  <li>
                    Participate in the voting system responsibly and in good
                    faith.
                  </li>
                  <li>
                    Tap the upvote when something feels spot-on and super
                    helpful.
                  </li>
                  <li>
                    Hit the downvote when something feels off — we rely on you
                    to keep things real.
                  </li>
                  <li>
                    Log in with Gmail so you don’t miss out on voting and
                    sharing your thoughts.
                  </li>
                  <li>
                    Drop feedback in the Experience section whenever you’ve got
                    a cool idea or spot something we should fix or share your
                    experience.
                  </li>
                  <li>
                    Respect intellectual property rights associated with the
                    website content.
                  </li>
                  <li>
                    Comply with all applicable laws and regulations while using
                    the platform.
                  </li>
                  <li>Stay engaged with us as our platform grows with you.</li>
                </ul>
              )}

              {tabChange === "dontsDtoList" && (
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Don’t vote randomly — your vote shapes someone’s real-life
                    experience!
                  </li>
                  <li>Don’t ignore warnings when a place has strict rules.</li>
                  <li>
                    Don’t spam our feedback system in the Experience section.
                  </li>
                  <li>Don’t use bots or cheat the system.</li>
                  <li>
                    Don’t bypass access controls or attempt unauthorized access.
                  </li>
                  <li>Don’t copy or distribute content without permission.</li>
                  <li>
                    Don’t interfere with website functionality or security.
                  </li>
                  <li>
                    Don’t violate community standards or local laws while using
                    the platform.
                  </li>
                </ul>
              )}
            </div>

            {/* Bottom Sparkles */}
          </section>
          <div className="flex justify-center gap-2 mt-8">
            <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse delay-75" />
            <Sparkles className="w-5 h-5 text-purple-400 animate-pulse delay-150" />
          </div>
        </main>
      </div>
    </>
  );
};

export default WebsiteDosAndDontsClient;
