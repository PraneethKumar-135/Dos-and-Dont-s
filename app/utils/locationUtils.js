export function getAddress(addressComponents, name) {
  if (!Array.isArray(addressComponents)) return name || "";

  const sublocality =
    addressComponents.find((c) => c.types.includes("sublocality_level_1"))
      ?.long_name || "";
  const locality =
    addressComponents.find((c) => c.types.includes("locality"))?.long_name ||
    "";
  const country =
    addressComponents.find((c) => c.types.includes("country"))?.long_name || "";

  let combined = "";

  if (!sublocality && !locality) {
    combined = country; // fallback if both missing
  } else {
    combined = [sublocality, locality].filter(Boolean).join(" "); // concatenate what exists
  }

  const lowerName = name.toLowerCase();
  const lowerSub = sublocality.toLowerCase();
  const lowerLocality = locality.toLowerCase();

  // If name already contains either sublocality or locality, return name
  if (
    (sublocality && lowerName.includes(lowerSub)) ||
    (locality && lowerName.includes(lowerLocality))
  ) {
    return [name, locality].filter(Boolean).join(" ");
  }

  // Otherwise, return name + combined
  return [name, combined].filter(Boolean).join(" ");
}

export function getStateAndCountry(addressComponents) {
  if (!Array.isArray(addressComponents)) return { state: "", country: "" };
  const state =
    addressComponents.find((c) =>
      c.types.includes("administrative_area_level_1")
    )?.long_name || "";

  const country =
    addressComponents.find((c) => c.types.includes("country"))?.long_name || "";

  return { state, country };
}
