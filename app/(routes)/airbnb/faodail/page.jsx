import AirbnbGoa from "@/components/airbnb/faodialClient";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.airbnbGoa;

export default function pangongfrozenlake() {
  return (
    <>
      <Schema id={"Faodail BNB Goa"} data={schemadata.airbnbFaodailSchema} />
      <AirbnbGoa />
    </>
  );
}
