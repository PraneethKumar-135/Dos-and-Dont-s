const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

export function createMetadata({ title, description, path, type = "website" }) {
  return {
    title,
    description,

    alternates: {
      canonical: `${path}`,
    },

    openGraph: {
      title,
      description,
      url: `${path}`,
      type,
    },

    twitter: {
      card: "summary_large_image",
    },
  };
}
