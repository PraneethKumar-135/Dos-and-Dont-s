"use client";

import { useEffect } from "react";
import Schema from "./Schema";

const TermlyPolicy = ({ policyId, id, data }) => {
  useEffect(() => {
    const initTermly = () => {
      if (window.termly && typeof window.termly.load === "function") {
        try {
          window.termly.load();
        } catch (err) {
          console.error("Termly init error:", err);
        }
      }
    };

    const ensureScript = () => {
      const existingScript = document.getElementById("termly-jssdk");

      if (existingScript) {
        initTermly();
        return;
      }

      const script = document.createElement("script");
      script.id = "termly-jssdk";
      script.src = "https://app.termly.io/embed-policy.min.js";
      script.async = true;

      script.onload = () => initTermly();
      script.onerror = () => console.error("Failed to load Termly script");

      document.body.appendChild(script);
    };

    ensureScript();
  }, []);

  return (
    <>
      <Schema id={id} data={data} />
      <div className="bg-linear-to-r from-blue-50 via-white to-purple-10 min-h-screen py-10">
        <div className="shadow-2xl rounded-2xl mx-20 max-md:mx-5 p-5 bg-white">
          <div name="termly-embed" data-id={policyId} />
        </div>
      </div>
    </>
  );
};

export default TermlyPolicy;
