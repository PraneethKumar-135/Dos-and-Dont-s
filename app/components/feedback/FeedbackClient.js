"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Send, CheckCircle2 } from "lucide-react";
import { useSelector } from "react-redux";
import SignUpModal from "@/components/sign/SignUpModal";
import { postExperienceInfo } from "@/services/internal/experienceservice";

const FeedbackClient = () => {
  const user = useSelector((state) => state.authSlice.user);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const router = useRouter();

  const [formData, setFormData] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("pendingFormData");
      if (saved) return JSON.parse(saved);
    }

    return {
      name: "",
      email: user?.email || "",
      testimonialConsent: false,
      showName: false,
      anonymous: false,
      feedbackSuggestions: "",
    };
  });

  const [submitted, setSubmitted] = useState(null);
  const [errors, setErrors] = useState({});
  const [pendingSubmit, setPendingSubmit] = useState(false); // ✅ NEW

  {
    /*} const frequencies = ["Daily", "Weekly", "Monthly", "First Time"];*/
  }
  const MAX_CHAR_LENGTH = 500;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };
  const handleTestimonialToggle = (checked) => {
    setFormData((prev) => ({
      ...prev,
      testimonialConsent: checked,
      showName: checked,
      anonymous: false,
    }));
  };
  const handleShowNameChange = (checked) => {
    setFormData((prev) => ({
      ...prev,
      showName: checked,
      anonymous: checked ? false : prev.anonymous,
    }));
  };
  const handleAnonymousChange = (checked) => {
    setFormData((prev) => ({
      ...prev,
      anonymous: checked,
      showName: checked ? false : prev.showName,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.feedbackSuggestions.trim()) {
      newErrors.feedbackSuggestions = "Feedback / Suggestions is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!user) {
      sessionStorage.setItem("pendingFormData", JSON.stringify(formData));
      setPendingSubmit(true);
      setShowLoginModal(true);
      return;
    }
    if (validateForm()) {
      const payload = {
        FullName: formData.name,
        Email: formData.email,
        Feedback: formData.feedbackSuggestions,
        Use_Feedback: formData.testimonialConsent ? "yes" : "no",

        Show_Anonymous: formData.testimonialConsent
          ? formData.anonymous
            ? "yes"
            : "no"
          : "",
      };
      console.log("📦 Experience Payload Preview:", payload);

      try {
        const response = await postExperienceInfo(payload);
        if (response) {
          setSubmitted("true");
          window.scrollTo({ top: 0, behavior: "smooth" });
          setFormData({
            name: "",
            email: "",
            testimonialConsent: false, // ✅
            showName: false,
            anonymous: false,
            feedbackSuggestions: "",
          });
          sessionStorage.removeItem("pendingFormData"); // ✅ clear saved data after success
          setTimeout(() => router.push("/"), 4000);
        }
      } catch (error) {
        console.log("API error:", error.response?.data || error);
        window.scrollTo({ top: 0, behavior: "smooth" });
        setSubmitted("false");
        setFormData(formData);
        setTimeout(() => {
          router.push("/");
          setSubmitted(null);
        }, 3000);
      }
    } else {
      // Scroll to first error
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (submitted === "true") {
    return (
      <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10 flex items-center justify-center py-8 px-2">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-sm:max-w-xs max-w-2xl w-full text-center border border-black">
          <div className="w-16 h-16 bg-linear-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <CheckCircle2 className="w-10 h-10 max:h-16 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5">
            Feedback Received!
          </h2>
          <p className="text-gray-600 md:text-lg leading-relaxed mb-4">
            Thank you for taking the time to share your detailed Feedback with
            us.
          </p>
        </div>
      </div>
    );
  } else if (submitted === "false") {
    return (
      <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10 flex items-center justify-center py-8 px-2">
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-sm:max-w-xs max-w-2xl w-full text-center border border-black">
          <div className="w-16 h-16 bg-linear-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <CheckCircle2 className="w-10 h-10 max:h-16 text-white" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-5">
            Feedback Not Submitted!
          </h2>
          <p className="text-gray-600 md:text-lg leading-relaxed mb-4">
            Please try again.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-linear-to-r from-blue-50 via-white to-purple-10 px-4 md:px-8 pt-10 pb-28">
        <h2 className="text-3xl md:text-4xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent my-10 flex gap-3 items-center text-center justify-center">
          Your thoughts help us make Dos & Don’ts
          <br /> clearer and more useful.
        </h2>

        <div className="max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-linear-to-r from-blue-50 via-white to-purple-10 px-5 md:px-10 py-6 text-white">
              <div className="flex items-center gap-3 md:gap-5 mb-2">
                <h1 className="text-xl md:text-3xl font-bold bg-linear-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent block leading-tight">
                  Dos and Don&apos;ts
                </h1>
              </div>
              <p className="text-sm md:text-xl text-cyan-600">
                Share your Feedback
              </p>
            </div>

            <div className="p-5 md:p-10">
              <div className="space-y-6 md:space-y-8">
                <div className="grid grid-cols-1 gap-6 md:gap-8">
                  <div>
                    <label className="block text-base md:text-lg font-semibold text-gray-700 mb-2 md:mb-3">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 md:px-6 py-3 md:py-4 text-base md:text-lg border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all ${
                        errors.name ? "border-red-400" : "border-gray-200"
                      }`}
                      placeholder="Enter Your Name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-2">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-base md:text-lg font-bold text-gray-700 mb-2 md:mb-3">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 md:px-6 py-3 md:py-4 text-base md:text-lg border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all ${
                        errors.email ? "border-red-400" : "border-gray-200"
                      }`}
                      placeholder="Enter Your Email"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-2">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div>
                  <label className="block text-lg font-bold mt-10 text-gray-700 mb-3">
                    Describe your Feedback/Suggestions *
                  </label>
                  <textarea
                    name="feedbackSuggestions"
                    value={formData.feedbackSuggestions}
                    onChange={handleChange}
                    rows="4"
                    maxLength={MAX_CHAR_LENGTH}
                    className={`w-full px-6 py-4 text-lg border-2 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-200 transition-all resize-none ${
                      errors.feedbackSuggestions
                        ? "border-red-400"
                        : "border-gray-200"
                    }`}
                    placeholder="Share your Feedback / Suggestions for improvement..."
                  />
                  {errors.feedbackSuggestions && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.feedbackSuggestions}
                    </p>
                  )}

                  <div className="flex justify-between items-center mt-1">
                    <div className="flex-1">
                      {formData.feedbackSuggestions.length >=
                        MAX_CHAR_LENGTH && (
                        <p className="text-red-500 text-sm font-semibold">
                          Maximum character limit reached!
                        </p>
                      )}
                    </div>
                    <p
                      className={`text-sm ml-4 ${
                        formData.feedbackSuggestions.length >= MAX_CHAR_LENGTH
                          ? "text-red-500 font-semibold"
                          : "text-gray-500"
                      }`}
                    >
                      {formData.feedbackSuggestions.length}/{MAX_CHAR_LENGTH}
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <label className="flex items-center gap-3 cursor-pointer mb-4">
                  <input
                    type="checkbox"
                    checked={formData.testimonialConsent}
                    onChange={(e) => handleTestimonialToggle(e.target.checked)}
                    className="w-5 h-5 accent-blue-600"
                  />
                  <h3 className="text-lg font-bold text-gray-700">
                    Use my feedback as a testimonial
                  </h3>
                </label>

                <div className="space-y-3 ml-8">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.showName}
                      onChange={(e) => handleShowNameChange(e.target.checked)}
                      disabled={!formData.testimonialConsent}
                      className="w-5 h-5 accent-blue-600 disabled:opacity-50"
                    />

                    <span className="text-gray-700 text-base">
                      Show my name
                    </span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.anonymous}
                      onChange={(e) => handleAnonymousChange(e.target.checked)}
                      disabled={!formData.testimonialConsent}
                      className="w-5 h-5 accent-blue-600 disabled:opacity-50"
                    />

                    <span className="text-gray-700 text-base">
                      Keep it anonymous
                    </span>
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="flex gap-4 max-sm:flex-col mt-10">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 bg-linear-to-r from-cyan-500 to-blue-600 text-white py-4 px-6 rounded-xl text-xl hover:from-cyan-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center  cursor-pointer gap-3"
                >
                  <Send className="w-6 h-6" />
                  Submit Feedback
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ Login Modal */}
      {showLoginModal && (
        <SignUpModal
          onClose={() => {
            setShowLoginModal(false);
          }}
        />
      )}
    </>
  );
};

export default FeedbackClient;
