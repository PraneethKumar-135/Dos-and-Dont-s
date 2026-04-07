import { Navigation } from "lucide-react";
import SearchInputBox from "@/components/SearchBox";
import NearbyPopularPlaces from "@/components/place/NearbyPopularPlaces";

import { features } from "@/data/features";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";

export default async function Home() {
  return (
    <>
      <Schema id={"home-schema"} data={schemadata.homeSchema} />
      <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10">
        {/* ✅ Client-only side effect */}

        {/* Hero Section */}
        <main className="relative pt-10">
          <section className="max-w-7xl mx-auto px-6 pb-20">
            <div className="text-center mb-12">
              <h1 className="bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent block text-[2.5rem] md:text-6xl font-bold mt-6 md:mb-10 mb-6 leading-tight pb-2">
                Know before you go
              </h1>

              <p className="text-xl text-gray-600 md:mb-12 mb-10 max-w-3xl mx-auto">
                Discover the essential dos and don&apos;ts for any place in the
                world. Make your experience memorable for all the right reasons.
              </p>

              {/* Search Section */}
              <SearchInputBox />

              {/* Nearby Places Suggestions */}
              <div className="relative max-w-6xl mx-auto my-16">
                <div className="bg-linear-to-br from-blue-50 via-white to-purple-50 rounded-3xl px-3 py-4 sm:px-4 sm:py-5 md:px-6 md:py-6 lg:p-8 shadow-2xl">
                  <div className="text-center mb-8">
                    <div className="flex items-center justify-center mb-4">
                      <Navigation className="w-8 h-8 text-red-600 mr-3" />
                      <h2 className="text-2xl font-bold text-gray-800">
                        Places near you
                      </h2>
                    </div>
                    <p className="text-gray-600">
                      Discover dos and don&apos;ts for places around your
                      location
                    </p>
                  </div>
                  {/* <NearbyPopularPlaces /> */}
                </div>
              </div>
            </div>
          </section>

          {/* Features Section */}
          <section className="bg-white py-10 mb-10">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  Why Dos and Don&apos;ts?
                </h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Every place has its unique culture, customs, and unwritten
                  rules. We help you navigate them with confidence.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                  <div
                    key={index}
                    className="text-center p-6 rounded-2xl hover:shadow-xl transition-all duration-300 group hover:bg-gray-50"
                  >
                    <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
