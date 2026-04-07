import Image from "next/image";
import { CiImageOn } from "react-icons/ci";
import GoogleMapComponent from "@/components/GoogleMaps";
import StarsRatingDisplay from "@/components/StarsRatingDisplay";
import OverviewComponent from "@/components/place/OverviewComponent";
import WikipediaData from "@/components/place/WikipediaData";
import DodComponent from "@/components/place/dod/DodComponent";

import { getPlaceDetailsServer } from "@/services/external/google.server";
import { getAddress } from "@/utils/locationUtils";
import { getDodInformationServer } from "@/services/internal/subjectService.server";
import { notFound } from "next/navigation";
import ReduxPlaceDetailsHydrator from "@/components/place/ReduxPlaceDetailsHydrator";
import Schema from "@/components/Schema";

export async function generateMetadata({ params }) {
  const { slug, placeId } = await params;

  if (!placeId) {
    return {
      title: "Place not found | Dos and Don'ts",
      robots: { index: false, follow: false },
    };
  }

  const place = await getPlaceDetailsServer(placeId);
  const name = place?.name || slug;

  return {
    title: {
      absolute: `Dos and Don'ts in ${place.name}`,
    },

    description: place?.formatted_address || `Explore details for ${name}`,

    openGraph: {
      title: `Dos and Don'ts in ${name}`,
      description: place?.formatted_address || `Explore details for ${name}`,
      url: `/place/${slug}/${placeId}`,
      siteName: "Dos and Don'ts",
      type: "article",
      images: [
        {
          url: place?.photos?.[0] || "/assets/DND.png",
          width: 1200,
          height: 630,
          alt: `Dos and Don'ts in ${name}`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `Dos and Don'ts in ${name}`,
      description: place?.formatted_address || `Explore details for ${name}`,
      images: [place?.photos?.[0] || "/assets/DND.png"],
    },

    alternates: {
      canonical: `/place/${slug}/${placeId}`,
    },
  };
}

export default async function PlacePage({ params }) {
  const { slug, placeId } = await params;
  
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!placeId) {
    notFound();
  }

  // 1️⃣ Google REST
  const place = await getPlaceDetailsServer(placeId);

  // 2️⃣ Backend REST
  const formattedName = getAddress(place.address_components, place.name);
  const dod = await getDodInformationServer(
    place.place_id,
    formattedName,
    place.country,
    place.state,
    place.name,
    place.formatted_address,
  );

  const placeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/place/${slug}/${placeId}#webpage`,
        url: `${baseUrl}/place/${slug}/${placeId}`,
        name: place.name + " - Dos and Don'ts",
        isPartOf: { "@id": `${baseUrl}/#website` },
        publisher: { "@id": `${baseUrl}/#organization` },
        breadcrumb: {
          "@id": `${baseUrl}/place/${slug}/${placeId}#breadcrumb`,
        },
      },
      {
        "@type": [
          "TouristAttraction",
          "FoodEstablishment",
          "LocalBusiness",
          "Place",
        ],
        "@id": `${baseUrl}/place/${slug}/${placeId}/#Place`,
        url: `${baseUrl}/place/${slug}/${placeId}`,
        name: place.name,
        description: place.description,
        image: place.photos?.[0],
        publisher: { "@id": `${baseUrl}/#organization` },
        address: {
          "@type": "PostalAddress",
          streetAddress: place.formatted_address,
          addressRegion: place.state,
          addressCountry: place.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: place?.location?.lat,
          longitude: place?.location?.lng,
        },
        aggregateRating: place.rating
          ? {
              "@type": "AggregateRating",
              ratingValue: place.rating,
              reviewCount: place.user_ratings_total,
            }
          : undefined,
        mainEntityOfPage: {
          "@id": `${baseUrl}/place/${slug}/${placeId}#webpage`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${baseUrl}/place/${slug}/${placeId}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${baseUrl}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: place.name,
            item: `${baseUrl}/place/${slug}/${placeId}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <Schema id={`place-schema-${placeId}`} data={placeSchema} />
      <ReduxPlaceDetailsHydrator place={place} />
      <section className="w-full flex justify-center items-center pb-10 relative pt-[10vh] max-md:h-full ">
        <div
          className={`max-xl:h-auto max-md:flex-col max-md:space-x-0 w-[90%] border border-black flex rounded-3xl space-x-5 shadow-lg p-5 h-137.5 ease-in-out`}
        >
          <section className="w-1/2 max-md:w-full">
            <section className="flex items-center justify-center max-md:gap-5 gap-10 max-xl:flex-col max-xl:items-start py-5 max-md:py-5 max-xl:py-8">
              <aside className="w-1/2 max-xl:w-full space-y-3 pl-3 md:pl-5">
                <h1 className="font-semibold text-xl">{place.name}</h1>
                <p>{place.formatted_address}</p>
                {place.rating && (
                  <div className="flex items-center space-x-2 text-sm">
                    <StarsRatingDisplay rating={place.rating} />
                    <p>
                      {place.rating} ({place.user_ratings_total})
                    </p>
                  </div>
                )}
              </aside>

              <div className="h-52 w-1/2 flex items-center justify-center bg-transparent max-xl:w-full relative">
                {place.photos ? (
                  <Image
                    src={place.photos[0]}
                    alt="Place"
                    width={350}
                    height={80}
                    className="max-w-full max-h-full w-auto rounded-md shadow-2xl"
                    unoptimized
                    loading="eager"
                  />
                ) : (
                  <CiImageOn size={200} className="shadow-2xl rounded-md" />
                )}
                {/* <div className='hover:border hover:text-white p-2 rounded-md absolute bottom-5 right-3 flex items-center gap-2 text-transparent text-sm cursor-pointer' onClick={() => setMorePictures(true)}><Images className='' size={15} /><span>See more</span></div> */}
              </div>
            </section>

            {place.formatted_address && place.website && place.plus_code ? (
              <OverviewComponent {...place} />
            ) : (
              <WikipediaData placeName={place.name} />
            )}
          </section>
          {/*Dos and Donts Component*/}
          <DodComponent dodData={dod} placeID={placeId} />
        </div>
      </section>

      <div
        className="w-[80%] left-[10%] py-10 mb-20 rounded-3xl translate-y-10 relative"
        style={{ height: "88vh" }}
      >
        <GoogleMapComponent searchlocation={place.location} />
      </div>
    </>
  );
}
