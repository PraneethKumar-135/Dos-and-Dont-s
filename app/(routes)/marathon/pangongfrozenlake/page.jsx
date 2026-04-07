import Pangongfrozenlake from "@/components/marathon/pangongfrozenlakeClient";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.marathonpangonglake;

export default function pangongfrozenlake() {
  return (
    <>
      <Schema
        id={"Pangong frozen lake run"}
        data={schemadata.marathonPangongLakeSchema}
      />
      <Pangongfrozenlake />
    </>
  );
}
