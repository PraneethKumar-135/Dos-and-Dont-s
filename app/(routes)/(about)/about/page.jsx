import Image from "next/image";
import Link from "next/link";
import Carousel from "@/components/Carousel";
import { cards } from "@/data/about-cards";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.about;

export default function About() {
  return (
    <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10 flex flex-col items-center justify-center px-6 py-4">
      <section className="relative mx-auto mb-10">
        <Image
          src="/blogs/About.png"
          width={600}
          height={1200}
          alt="About Dos and Don'ts"
          className="h-auto rounded-xl shadow-md object-cover"
          priority
        />
      </section>

      <section className="relative flex justify-center py-10 sm:py-16">
        <div className="relative max-w-6xl mx-auto rounded-3xl shadow-lg p-4 sm:p-5 md:p-6 lg:p-8">
          <Carousel>
            {cards.map((card) => (
              <Link key={card.link} href={card.link}>
                <div className="relative w-full h-40 p-1">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="rounded-md object-contain"
                  />
                </div>

                <h2 className="font-bold mt-2 text-center">{card.title}</h2>

                <p className="line-clamp-2 text-center text-gray-600 text-sm mt-1">
                  {card.description}
                </p>

                <p className="text-blue-600 text-center mt-2 font-medium text-sm hover:underline">
                  Read More..
                </p>
              </Link>
            ))}
          </Carousel>
        </div>
      </section>
    </div>
  );
}
