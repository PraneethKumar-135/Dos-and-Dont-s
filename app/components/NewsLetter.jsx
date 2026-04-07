"use client";

import { useState } from "react";
import styles from "@/(routes)/blog/blog.module.css";

const WP_API_NEWS = process.env.NEXT_PUBLIC_WORDPRESS_NEWSLETTER;

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    if (!email) {
      setStatus("Please enter a valid email");
      return;
    }

    const formData = new FormData();
    formData.append("your-email", email);

   
    formData.append("_wpcf7", "76"); 
    formData.append("_wpcf7_unit_tag", "wpcf7-f76-p76-o1");
    formData.append("_wpcf7_container_post", "76"); 
    formData.append("_wpcf7_locale", "en_US");
    formData.append("_wpcf7_version", "5.8"); 
   

    try {
      const res = await fetch(
       `${WP_API_NEWS}//contact-form-7/v1/contact-forms/76/feedback`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await res.json();
      console.log(data);
      if (data.status === "mail_sent") {
        setStatus("Subscribed successfully 🎉");
        setEmail("");
      } else if (data.status === "validation_failed") {
        setStatus(
          data.invalid_fields[0]?.message || "Validation failed"
        );
      } else {
        setStatus(data.message || "Subscription failed");
      }
    } catch (err) {
      setStatus("Network error");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mt-[8px] flex flex-wrap bg-white py-1 pr-1 pl-[17.4px] justify-between rounded-[8px] w-[100%]">
        <input
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Your Email Address"
          className={`${styles.emailIn} text-[14px] text-gray-900 focus:outline-none focus:ring-0 placeholder:text-gray-900 placeholder:text-[10px]`}
        />

        <button
          type="submit"
          className={`${styles.subscribe} px-[10px] py-[8px] bg-[#2E5DF3] rounded-[8px] text-white text-[12px] leading-[16.3px] cursor-pointer`}
        >
          Subscribe
        </button>
      </div>

      {status && <p className="mt-2 text-white text-[11px]">{status}</p>}
    </form>
  );
}
