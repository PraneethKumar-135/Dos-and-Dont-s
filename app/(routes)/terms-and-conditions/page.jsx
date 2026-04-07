import TermlyPolicy from "@/components/TermlyPolicy";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.termsandconditions;

const TermsAndConditions = () => {
  return (
    <TermlyPolicy
      policyId="378557d9-3de6-4eae-be66-ba68e23cbce1"
      id="Terms And Conditions"
      data={schemadata.termsAndConditionsSchema}
    />
  );
};

export default TermsAndConditions;
