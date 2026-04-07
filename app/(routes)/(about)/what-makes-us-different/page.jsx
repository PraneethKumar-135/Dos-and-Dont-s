import React from "react";
import { Sparkles, Users } from "lucide-react";
import { seoConfig } from "@/data/seo-data";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";

export const metadata = seoConfig.whatmakesusdifferent;

const WhatMakesUsDifferent = () => {
  return (
    <>
    <Schema id={"What Makes Us Different"} data={schemadata.whatMakesUsDifferentSchema}/>
      <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10 flex flex-col items-center">
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent my-10 flex gap-3 items-center  justify-center">
          Why Dos-and-Donts.com
        </h2>
        {/* Main Content Card */}
        <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50 max-w-4xl space-y-6 text-gray-700 text-lg leading-relaxed">
          <p>
            Dos-and-Donts.com isn&apos;t just another review platform —
            it&apos;s a purpose-built guidance engine. While other sites focus
            on broad reviews, ratings, and open-ended opinions,
            Dos-and-Donts.com simplifies decision-making by giving users
            actionable, experience-based dos and don&apos;ts for any place they
            plan to visit.
          </p>

          <p>
            Instead of scrolling through long reviews, mixed opinions, or
            unstructured discussions, users get clear, concise, and directly
            usable insights. Every entry is formatted into bite-sized dos and
            don&apos;ts, helping people understand exactly what to follow,
            avoid, prepare for, or expect.
          </p>

          <p>
            Our community-driven upvote and downvote system ensures that the
            most accurate, helpful, and relevant dos and don&apos;ts rise to the
            top — making the platform dynamic, trustworthy, and always
            improving.
          </p>

          <p className="pb-5">
            Where other platforms answer “How was your experience?”,
            Dos-and-Donts.com answers “What should you actually do or avoid to
            have a smooth experience?”.
          </p>

          <span className="text-xl textfont-medium text-center text-transparent bg-clip-text bg-linear-to-r from-cyan-500 to-blue-600 ">
            {" "}
            It&apos;s practical. Quick. Clutter-free.
          </span>

          {/* Highlighted Point */}
          <div className="relative my-6 p-6 bg-linear-to-r from-blue-50 to-indigo-50 rounded-2xl md:border-l-4 max-sm:border-t-4 border-blue-500 flex items-start gap-4">
            <div className="shrink-0 w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <p className="text-gray-700">
              Designed for people who want straightforward guidance, not endless
              reviews. By sharing experiences, tips, and even slip-ups, our
              community helps everyone make smart choices — quickly and
              confidently.
            </p>
          </div>
        </section>

        {/* Bottom Sparkles */}
        <section className="flex justify-center gap-3 mt-12 mb-8">
          <Sparkles className="w-6 h-6 text-blue-400 animate-pulse" />
          <Sparkles className="w-6 h-6 text-indigo-400 animate-pulse delay-75" />
          <Sparkles className="w-6 h-6 text-purple-400 animate-pulse delay-150" />
        </section>
      </div>
    </>
  );
};

export default WhatMakesUsDifferent;
