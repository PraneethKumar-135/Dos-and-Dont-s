import TermlyPolicy from "@/components/TermlyPolicy";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.privacypolicy;

const PrivacyPolicy = () => {
  return (
    <TermlyPolicy
      policyId="7a2b7cea-7d81-47d5-9265-f5f0d245d6c3"
      id="Privacy Policy"
      data={schemadata.privacyPolicySchema}
    />
  );
};

export default PrivacyPolicy;
