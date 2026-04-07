import ExploreButton from "@/components/blog/ExploreButton";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";
import { Users, Sparkles } from "lucide-react";

export const metadata = seoConfig.rulesInIndia;

const RulesInIndia = () => {
  const indiaRules = [
    {
      icon: "👕",
      title: "Do dress modestly at traditional or religious locations",
      description:
        "Shoulders, knees, and midriff covered = respectful and welcome.",
      type: "do",
    },
    {
      icon: "👟",
      title: "Don't wear shoes inside sacred places",
      description:
        "Temples, mosques, gurudwaras, and sometimes even homes expect a shoe-free entry.",
      type: "dont",
    },
    {
      icon: "💰",
      title: "Do bargain — but nicely!",
      description:
        "A friendly smile + respectful tone = happy vendor + happy you.",
      type: "do",
    },
    {
      icon: "🦶",
      title: "Don't point your feet at people or deities",
      description:
        "It's considered disrespectful. Tuck them politely when sitting.",
      type: "dont",
    },
    {
      icon: "🙏",
      title: "Do accept prasad or offerings with your right hand",
      description: "It's a cultural symbol of respect.",
      type: "do",
    },
    {
      icon: "👥",
      title: "Don't disrespect queues",
      description:
        "India loves a good line — even if it's a slightly crooked one.",
      type: "dont",
    },
    {
      icon: "🌶️",
      title: "Do try local food — but check spice levels",
      description:
        '"Medium spicy" means different things in different states. Beware.',
      type: "do",
    },
    {
      icon: "🗺️",
      title: "Don't rely only on navigation maps",
      description:
        "Ask locals! They'll often give you a shortcut you never knew existed.",
      type: "dont",
    },
    {
      icon: "😊",
      title: "Do embrace the warmth",
      description:
        "Smiles and small talk are big parts of everyday kindness here.",
      type: "do",
    },
    {
      icon: "👶",
      title: "Don't touch anyone's head",
      description:
        "Especially children — it's a cultural boundary in many places.",
      type: "dont",
    },
  ];

  return (
    <>
      <Schema id={"Rules in India"} data={schemadata.rulesInIndiaSchema} />
      <main className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10">
        {/* Content Section */}
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="space-y-8 animate-fadeIn">
            {/* Header */}
            <div className="text-center max-md:text-left mb-12">
              <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent mb-4 flex gap-3 items-center justify-center">
                <Sparkles className="hidden md:block w-8 h-8 text-blue-400" />
                10 Unspoken Rules Everyone Should Know in India
                <Sparkles className="hidden md:block w-8 h-8 text-blue-400" />
              </h2>
              <p className="text-lg text-blue-500 italic mb-6">
                Because sometimes the smallest &quot;don&apos;t&quot; saves you
                from the biggest embarrassment!
              </p>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
                Visiting in India is a beautiful mix of chaos, colours, culture,
                and kindness. But like every place, India has its own unspoken
                rules that locals naturally follow — and visitors often miss.
                Here&apos;s a simple guide to help you blend in effortlessly and
                avoid those &quot;oops&quot; moments.
              </p>
            </div>

            {/* Rules Grid */}
            <div className="grid md:grid-cols-2 gap-6">
              {indiaRules.map((rule, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 ${
                    rule.type === "dont" ? "border-red-500" : "border-green-500"
                  }`}
                >
                  <div className="flex items-center gap-4 max-md:flex-col max-md:items-start">
                    <div className="text-3xl shrink-0">{rule.icon}</div>
                    <div className=" space-y-2">
                      <h3 className="text-lg font-bold text-gray-800 text-left">
                        {rule.title}
                      </h3>
                      <p className="text-gray-600  text-lg leading-relaxed text-left">
                        {rule.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-16 bg-linear-to-r from-blue-50 via-white to-purple-10 rounded-2xl p-8 md:p-12 text-center  shadow-2xl">
            <Users className="w-12 h-12 mx-auto mb-4 text-blue-400" />
            <p className="text-2xl mb-6 max-w-2xl mx-auto bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent block">
              Want more place-specific dos and don&apos;ts? Explore the
              destinations listed on our homepage.
            </p>
            <ExploreButton />
          </div>
        </div>
      </main>
    </>
  );
};

export default RulesInIndia;
