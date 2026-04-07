import TermlyPolicy from "@/components/TermlyPolicy";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.disclaimer;

const TermsAndConditions = () => {
  return (
    <TermlyPolicy
      policyId="46616ca1-ffe6-465c-8fcb-9b6b65ff1a9c"
      id="Disclaimer"
      data={schemadata.disclaimerSchema}
    />
  );
};

export default TermsAndConditions;
