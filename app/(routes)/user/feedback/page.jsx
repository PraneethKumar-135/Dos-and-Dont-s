import ExperienceClient from "@/components/feedback/FeedbackClient";
import Schema from "@/components/Schema";
import { schemadata } from "@/data/schema-data";
import { seoConfig } from "@/data/seo-data";

export const metadata = seoConfig.feedback;

export default function Experience() {
  return (
    <>
      <Schema id={"Feedback"} data={schemadata.feedbackSchema} />
      <ExperienceClient />
    </>
  );
}
