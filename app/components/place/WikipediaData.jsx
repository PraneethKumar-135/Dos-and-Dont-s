import { getwikipediaData } from "@/services/external/wikipedia.server";

const WikipediaData = async ({ placeName }) => {
  if (!placeName) return null;
  console.log("fetching wikipedia data for " + placeName);

  let extract = "";

  try {
    const data = await getwikipediaData(placeName);
    extract = data?.extract || "";
  } catch (err) {
    console.error("Wikipedia fetch failed", err);
  }

  return (
    <div
      className="mt-3 text-gray-800 leading-7 pl-5 max-sm:hidden w-full max-h-64 overflow-y-auto overflow-x-hidden"
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {extract}
    </div>
  );
};

export default WikipediaData;
