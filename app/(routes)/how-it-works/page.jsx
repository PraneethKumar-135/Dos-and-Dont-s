import { Sparkles, ClipboardCheck, ArrowBigRightDash } from "lucide-react";
import { steps } from "@/data/how-it-works-steps";
import { seoConfig } from "@/data/seo-data";
import { schemadata } from "@/data/schema-data";
import Schema from "@/components/Schema";

export const metadata = seoConfig.howitworks;

const HowItWorks = () => {
  return (
    <>
      <Schema id={"How It Works"} data={schemadata.howItWorksSchema} />
      <div className="bg-linear-to-r from-blue-50 via-white to-purple-10 min-h-screen flex flex-col">
        {/* Hero Icon */}
        <section className="flex justify-center mt-12 mb-8">
          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-r from-cyan-500 to-blue-600 rounded-full blur-xl opacity-40"></div>
            <div className="relative bg-linear-to-r from-cyan-500 to-blue-600 w-16 h-16 rounded-full flex items-center justify-center shadow-lg">
              <ClipboardCheck className="w-8 h-8 text-white" />
            </div>
          </div>
        </section>

        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent pb-10 flex gap-3 items-center justify-center">
          How It Works
        </h2>

        {/* Steps Card */}
        <section className="max-w-4xl mx-auto  bg-white/80 backdrop-blur-sm rounded-3xl p-10 md:p-16 shadow-2xl border border-white/50 space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex gap-4 items-start p-4 rounded-xl  bg-linear-to-r from-cyan-50 to-blue-50 border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              {/* Centered Arrow Icon instead of number */}
              <span className="shrink-0 w-8   mt-5 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-center leading-none">
                <ArrowBigRightDash className="w-5  h-5" />
              </span>
              <div>
                <p className="font-bold text-gray-900 text-lg mb-1">
                  {step.title}:
                </p>
                <p className="text-gray-700 text-lg">{step.description}</p>
                {step.title === "Vote Smartly" && (
                  <>
                    <p>{step.description?.Upvote}</p>
                    <p>{step.description?.Downvote}</p>
                  </>
                )}
              </div>
            </div>
          ))}
        </section>

        {/* Bottom Sparkles */}
        <section className="flex justify-center gap-2 mt-12 mb-12">
          <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
          <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse delay-75" />
          <Sparkles className="w-5 h-5 text-purple-400 animate-pulse delay-150" />
        </section>
      </div>
    </>
  );
};

export default HowItWorks;
