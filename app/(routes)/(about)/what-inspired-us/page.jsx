import React from "react";
import { Sparkles, MapPin, Clock } from "lucide-react";
import { painPoints } from "@/data/what-inspired-us-points";
import { seoConfig } from "@/data/seo-data";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";

export const metadata = seoConfig.whatinspiredus;

const WhatInspiredUs = () => {
  return (
    <>
      <Schema id={"What Inspried Us"} data={schemadata.whatInspiredUsSchema}/>
      <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10">
        {/* Hero Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8  py-5">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent mt-10 flex gap-3 items-center justify-center">
              What Inspired Us
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every great idea comes from a real problem. Here&apos;s ours.
            </p>
          </div>

          {/* Story Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 mb-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-linear-to-r from-blue-50 via-white to-purple-10 rounded-full blur-3xl opacity-50 -translate-y-32 translate-x-32"></div>

            <div className="relative space-y-8">
              <div className="prose prose-lg max-w-none">
                <p className="text-2xl font-semibold text-gray-800 mb-6 leading-relaxed">
                  Have you ever reached a new place only to realize… you
                  unintentionally did something wrong?
                </p>

                <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-l-4 border-blue-500 mb-8">
                  <p className="text-gray-600 text-lg  leading-relaxed">
                    Been turned away at a temple for not knowing the dress code?
                    Made multiple trips to a government office because you
                    missed one tiny detail? Or simply felt lost in a new
                    environment?
                  </p>
                  <p className="text-gray-600 text-lg mt-4 ">
                    We&apos;ve been there too — embarrassed, frustrated, and
                    wishing someone had told us the real dos and don&apos;ts.
                  </p>
                </div>

                {/* Pain Points Grid */}
                <div className="grid md:grid-cols-3 gap-6 my-12">
                  {painPoints.map((point, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl p-6 border-2 border-gray-100 hover:border-blue-300 hover:shadow-lg transition-all duration-300 flex flex-col  items-center"
                    >
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4">
                        {point.icon}
                      </div>
                      <h3 className="font-bold  text-gray-900 mb-2">
                        {point.title}
                      </h3>
                      <p className="text-gray-600 text-md text-center ">
                        {point.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Real Stories */}
                <div className="space-y-6">
                  <div className="bg-linear-to-r from-orange-50 to-red-50 rounded-2xl p-6 border-l-4 border-orange-500">
                    <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-orange-600" />
                      Temple Visit Gone Wrong
                    </h3>
                    <p className="text-gray-600 text-lg   leading-relaxed">
                      On one visit to a temple, &quot;dress modestly&quot;
                      online didn&apos;t mention that men must wear dhotis and
                      women must wear sarees — costing us extra money, time, and
                      a lot of back-and-forth.
                    </p>
                  </div>

                  <div className="bg-linear-to-r from-green-50 to-teal-50 rounded-2xl p-6 border-l-4 border-green-500">
                    <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      The Tourist Spot Mishap
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      In Madhya Pradesh, we drove to a tourist spot only to
                      learn personal vehicles weren&apos;t allowed — forcing us
                      to return to the city, buy tickets, and repeat the
                      journey. A happy day turned stressful fast.
                    </p>
                  </div>
                </div>

                <p className="text-lg text-gray-600 leading-relaxed mt-8">
                  And it doesn&apos;t stop at temples or tourist places. From
                  passport offices to hospitals, airports, restaurants, and
                  hotels — we&apos;ve all heard the dreaded &quot;come back
                  tomorrow&quot; because crucial dos and don&apos;ts were hidden
                  or unclear.
                </p>

                <p className="text-xl font-semibold text-gray-800 mt-8">
                  Relatable, right?
                </p>
              </div>
            </div>
          </div>

          {/* Solution Section */}
          <div className="bg-linear-to-r from-blue-50 via-white  to-purple-10 rounded-3xl shadow-2xl p-8 md:p-12 text-black relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>

            <div className="relative">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-8 h-8" />
                <h2 className="text-3xl md:text-3xl font-bold">The Solution</h2>
              </div>

              <p className="text-lg leading-relaxed mb-6 text-black">
                That&apos;s exactly why{" "}
                <span className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent ">
                  Dos and Don&apos;ts
                </span>{" "}
                was born — a one-stop destination to know what to do and what
                not to do before you go anywhere, saving you time, money, and
                mental energy.
              </p>

              <p className="text-lg leading-relaxed mb-6 text-black">
                Here, real people share real experiences so you can enjoy
                smoother, simpler, stress-free visits — without sifting through
                endless pages of information.
              </p>

              <div className="bg-white/20 backdrop-blur-sm rounded-2xl ">
                <p className="text-lg leading-relaxed mb-6 text-black">
                  Because when you know better, you move better — and every
                  place becomes kinder, easier, and more memorable.
                </p>
                <p className=" text-center bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent block text-2xl">
                  Know before you go!
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="flex justify-center gap-4 mt-12">
            <Sparkles className="w-6 h-6 text-blue-400 animate-pulse" />
            <Sparkles
              className="w-6 h-6 text-purple-400 animate-pulse"
              style={{ animationDelay: "0.2s" }}
            />
            <Sparkles
              className="w-6 h-6 text-pink-400 animate-pulse"
              style={{ animationDelay: "0.4s" }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default WhatInspiredUs;
