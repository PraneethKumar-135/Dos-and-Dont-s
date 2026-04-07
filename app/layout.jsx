import Script from "next/script";
import "./globals.css";
import { schemadata } from "./data/schema-data";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <Script
          id="org-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemadata.mainSchema),
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-H37V643H5J"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-H37V643H5J');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  );
}
