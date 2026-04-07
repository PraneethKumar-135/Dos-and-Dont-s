import React from "react";
import { Sparkles, Users } from "lucide-react";
import { seoConfig } from "@/data/seo-data";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";

export const metadata = seoConfig.aboutus;

const AboutUs = () => {
  return (
    <>
      <Schema id={"About Us"} data={schemadata.aboutUsSchema}/>
      <div className="min-h-screen bg-linear-to-r from-blue-50 via-white  to-purple-10 flex items-center justify-center px-6 py-16">
        <section className="max-w-4xl">
          {/* Icon */}

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent my-10 flex gap-3 items-center justify-center">
            About Us
          </h2>

          {/* Main Content */}
          <section className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50">
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p className="">
                Hey! Welcome to Dos and Don&apos;ts, your go-to spot where doing
                the right stuff and ditching the wrong stuff makes all the
                difference.
              </p>

              <p>
                We get it—rules can be boring, but Dos and Don&apos;ts?
                They&apos;re your secret sauce for keeping your creative mojo
                flowing without the drama.
              </p>

              <p>
                Why bother with Dos and Don&apos;ts? Because nobody wants to
                waste time on stuff that doesn&apos;t work or make the same
                mistakes over and over. We&apos;re here to give you the
                no-nonsense, straightforward tips that help you get things done
                right and have fun doing it.
              </p>

              <p>
                Think of us as your laid-back crew who&apos;s got your back with
                smart advice and zero fluff. Whether you&apos;re just starting
                out or you&apos;ve been around the block, our Dos and
                Don&apos;ts help you create, connect, and crush it without
                stress.
              </p>

              <p>
                It&apos;s not about strict rules or being perfect, it&apos;s
                about making your creative life easier, better, and way more
                enjoyable. So, if you want to skip the headaches, avoid the
                common pitfalls, and make stuff happen, you&apos;re in the right
                place.
              </p>

              {/* Highlighted Community Section */}
              <div className="relative my-8 p-6 bg-linear-to-r from-blue-50 to-indigo-50 rounded-2xl md:border-l-4 max-sm:border-t-4 border-blue-500">
                <div className="flex items-start max-sm:flex-col gap-4">
                  <div className="shrink-0 w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2 text-xl">
                      The Coolest Part?
                    </h3>
                    <p className="text-gray-700">
                      We&apos;re not doing this alone — <strong>YOU</strong>{" "}
                      play a big role too. By sharing your experiences, tips,
                      and even the slip-ups, you&apos;re helping millions of
                      others learn how to do it the right way. It&apos;s like
                      crowdsourcing wisdom from the real ones who&apos;ve been
                      there, done that — and now everyone gets to level up
                      together.
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xl font-medium text-center text-transparent bg-clip-text bg-linear-to-r from-cyan-500 to-blue-600 pt-4">
                Let&apos;s get creative the smart way—no fuss, all fun.
              </p>
            </div>
          </section>

          {/* Bottom Decoration */}
          <section className="flex justify-center gap-2 mt-8">
            <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
            <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse delay-75" />
            <Sparkles className="w-5 h-5 text-purple-400 animate-pulse delay-150" />
          </section>
        </section>
      </div>
    </>
  );
};

export default AboutUs;
