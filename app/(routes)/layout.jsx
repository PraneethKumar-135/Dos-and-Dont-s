// app/(routes)/layout.jsx
import HeaderComponent from "@/components/header/HeaderComponent";
import Footer from "@/components/Footer";
import Providers from "@/Providers";
import PageImpressionLogger from "@/components/ImpressionsLogger";
import GoogleOneTap from "@/components/sign/GoogleOneTap";

const baseUrl = process.env.NEXT_PUBLIC_APP_URL;

export const metadata = {
  metadataBase: new URL(baseUrl),

  title: {
    default: "Dos and Don'ts | Know before you go",
    template: "%s | Dos and Don'ts",
  },

  description:
    "Discover dos and don'ts for places worldwide. Search any city or attraction and get concise, actionable guidance.",

  /* ✅ Open Graph */
  openGraph: {
    title: "Dos and Don'ts | Know before you go",
    description:
      "Discover dos and don'ts for places worldwide. Search any city or attraction and get concise, actionable guidance.",
    url: "/",
    siteName: "Dos and Don'ts",
    images: [
      {
        url: "/assets/DND.png", // public/og-image.jpg
        width: 1200,
        height: 630,
        alt: "Dos and Don'ts",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  /* ✅ Twitter */
  twitter: {
    card: "summary_large_image",
    title: "Dos and Don'ts | Know before you go",
    description:
      "Discover dos and don'ts for places worldwide. Search any city or attraction and get concise, actionable guidance.",
    images: ["/assets/DND.png"],
  },

  /* ✅ Canonical */
  alternates: {
    canonical: "/",
  },
};

export default function RoutesLayout({ children }) {
  return (
    <Providers>
      <PageImpressionLogger />
      <HeaderComponent />
      <div className="pt-[10vh]">
        <GoogleOneTap />
        {children}
      </div>
      <Footer />
    </Providers>
  );
}
