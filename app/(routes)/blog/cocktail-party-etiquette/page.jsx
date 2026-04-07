import ExploreButton from "@/components/blog/ExploreButton";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";
import { Users, Sparkles } from "lucide-react";

export const metadata = seoConfig.cocktailpartyetiquette;

const CocktailParty = () => {
  const cocktailTips = [
    {
      icon: "👔",
      title: "Dress for the Occasion",
      description: "Smart casual or semi-formal works for most events.",
      type: "do",
    },
    {
      icon: "🍽️",
      title: "Don't Arrive Hungry",
      description: "Helps you pace your drinks (and avoid overindulging).",
      type: "do",
    },
    {
      icon: "💬",
      title: "Mingle Instead of Parking in One Corner",
      description: "A smile, a hello, and you're instantly part of the room.",
      type: "do",
    },
    {
      icon: "🤝",
      title: "Avoid Holding a Drink and Plate in One Hand",
      description: "It gets messy during handshakes or photos.",
      type: "do",
    },
    {
      icon: "💐",
      title: "Compliment the Host",
      description: 'A simple "This is lovely!" always lands well.',
      type: "do",
    },
    {
      icon: "🤐",
      title: "Don't Overshare Personal Details",
      description: "Keep things light and positive.",
      type: "dont",
    },
    {
      icon: "🍸",
      title: "Drink Responsibly",
      description: "You want to be remembered for the right reasons!",
      type: "do",
    },
  ];

  return (
    <>
    <Schema id={"Cocktail Party Etiquettes"} data={schemadata.cocktailPartySchema} />
      <main className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10">
        {/* Content Section */}
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="space-y-8 animate-fadeIn">
            {/* Header */}
            <div className="text-center max-md:text-left mb-12">
              <h2 className="text-2xl md:text-3xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent mb-4 flex gap-3 items-center justify-center">
                <Sparkles className="hidden md:block w-8 h-8 text-blue-400" />
                Cocktail Party Etiquettes: Dos & Don&apos;ts for a Fun, Classy
                Night
                <Sparkles className="hidden md:block w-8 h-8 text-blue-400" />
              </h2>
              <p className="text-lg text-blue-500 italic mb-6">
                Perfect for launch events, networking nights, or your stylish
                weekend outing.
              </p>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                Cocktail parties are all about{" "}
                <span className="font-semibold text-blue-500">
                  good food, great conversations, and a relaxed vibe
                </span>{" "}
                with some fun. But a little etiquette goes a long way in making
                the evening memorable (for the right reasons!). Here&apos;s how
                to make sure you enjoy the night — without any awkward moments.
              </p>
            </div>

            {/* Tips Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
              {cocktailTips.map((tip, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-blue-500 flex items-center gap-4 max-md:flex-col max-md:items-start`}
                >
                  <div className="text-3xl">{tip.icon}</div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-3">
                      {tip.title}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {tip.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 bg-linear-to-r from-blue-50 via-white to-purple-10 rounded-2xl p-8 md:p-12 text-center  shadow-2xl">
            <Users className="w-12 h-12 mx-auto mb-4 text-blue-400" />
            <h3 className="text-2xl md:text-3xl font-bold mb-4 bg-linear-to-r from-cyan-500 to-blue-400 bg-clip-text text-transparent block">
              Ready for your next event?
            </h3>
            <p className="text-lg  mb-6 max-w-2xl mx-auto bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent block">
              Hosting or attending an event soon near you? Explore more dos and
              don&apos;ts of happening places on our website.{" "}
            </p>
            <ExploreButton />
          </div>
        </div>
      </main>
    </>
  );
};

export default CocktailParty;
