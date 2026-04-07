import Schema from "@/components/Schema";
import WebsiteDosAndDontsClient from "@/components/website-dos-and-donts/website-dos-and-dontsClient";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.websitedosanddonts;

export default function WebsiteDosAndDonts() {
  return (
    <>
      <Schema
        id={"Website Dos And Don'ts"}
        data={schemadata.websiteDosAndDontsSchema}
      />
      <WebsiteDosAndDontsClient />
    </>
  );
}
