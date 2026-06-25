import React, { useState } from "react";
import { T } from "@/theme";
import PageSection from "@/features/common/layout/PageContainer";
import { submitPublicContact } from "@/services/contentApi";
import { NURSING_COLLEGE_CONTACT } from "@/constants/nursingCollegeContact";

const DEFAULT_SUCCESS_MESSAGE =
  "Thank you. Your message was received and we have notified our team.";
const DEFAULT_ERROR_MESSAGE =
  "Failed to send. Please try again.";

const FIELD_LIMITS = {
  name: 300,
  email: 320,
  phone: 40,
  message: 20000,
};

/** Sent when the form has no subject field (API still expects `subject`). */
const DEFAULT_CONTACT_SUBJECT = "Contact form";

const McContactUsPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // "success" | "error" | null
  const [statusMessage, setStatusMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const digits = phone.replace(/[^\d]/g, "");
    return digits.length >= 7 && digits.length <= 15;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    const nameTrimmed = formData.name.trim();
    if (!nameTrimmed) {
      newErrors.name = "Name is required";
    } else if (nameTrimmed.length > FIELD_LIMITS.name) {
      newErrors.name = `Name must be at most ${FIELD_LIMITS.name} characters`;
    }

    const emailTrimmed = formData.email.trim();
    if (!emailTrimmed) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(emailTrimmed)) {
      newErrors.email = "Please enter a valid email address";
    } else if (emailTrimmed.length > FIELD_LIMITS.email) {
      newErrors.email = `Email must be at most ${FIELD_LIMITS.email} characters`;
    }

    const phoneTrimmed = formData.phone.trim();
    if (phoneTrimmed) {
      if (!validatePhone(phoneTrimmed)) {
        newErrors.phone = "Please enter a valid phone number";
      } else if (phoneTrimmed.length > FIELD_LIMITS.phone) {
        newErrors.phone = `Phone must be at most ${FIELD_LIMITS.phone} characters`;
      }
    }

    const messageTrimmed = formData.message.trim();
    if (!messageTrimmed) {
      newErrors.message = "Message is required";
    } else if (messageTrimmed.length > FIELD_LIMITS.message) {
      newErrors.message = `Message must be at most ${FIELD_LIMITS.message} characters`;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setStatusMessage("");

    try {
      const result = await submitPublicContact({
        fullName: nameTrimmed,
        email: emailTrimmed,
        phone: phoneTrimmed,
        subject: DEFAULT_CONTACT_SUBJECT,
        message: messageTrimmed,
      });

      setSubmitStatus("success");
      setStatusMessage(
        (result && typeof result.message === "string" && result.message.trim()) ||
          DEFAULT_SUCCESS_MESSAGE
      );
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
      setTimeout(() => {
        setSubmitStatus(null);
        setStatusMessage("");
      }, 6000);
    } catch (error) {
      setSubmitStatus("error");
      setStatusMessage(
        (error && error.message && String(error.message).trim()) || DEFAULT_ERROR_MESSAGE
      );
      setTimeout(() => {
        setSubmitStatus(null);
        setStatusMessage("");
      }, 6000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-gradient-to-br from-white via-[#F9FAFB] to-[#F0F4F9] min-h-screen">
      {/* Decorative background elements */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#223F7F]/5 to-[#008C8C]/5 rounded-full blur-3xl -z-10"></div>
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#008C8C]/5 to-[#223F7F]/5 rounded-full blur-3xl -z-10"></div>

      <PageSection className="!pt-[40px] md:!pt-[48px] !pb-[80px] md:!pb-[100px]">
        {/* Page Title with Animation */}
        <div className="mb-[80px] text-center max-w-7xl mx-auto w-full px-4">
          <div className="inline-block mb-4">
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${T.font.family}`}
              style={{
                backgroundColor: "rgba(0, 140, 140, 0.1)",
                color: "#008C8C",
              }}
            >
              ✨ We'd Love To Hear From You
            </span>
          </div>
          <h1
            className={`${T.font.family} font-bold text-[2.5rem] md:text-[3.5rem] text-[${T.color.secondary}] mb-6 leading-[1.2]`}
            style={{ color: T.color.secondary }}
          >
            Get In Touch
          </h1>
          <p
            className={`${T.font.family} text-[0.875rem] sm:text-[1rem] text-gray-600 leading-[1.8] md:whitespace-nowrap`}
          >
            Have a question about ASRAM College of Nursing? We&apos;re here to help and would love to hear from you.
          </p>
          <div className="w-20 h-1.5 bg-gradient-to-r from-[#008C8C] to-[#223F7F] mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 items-stretch gap-8 max-w-[1400px] mx-auto lg:grid-cols-2">
          {/* Left Side - Contact Information */}
          <div className="flex h-full flex-col">
            {/* Main Info Card */}
            <div
              className="flex h-full min-h-full flex-col rounded-2xl overflow-hidden shadow-2xl"
              style={{
                background: `linear-gradient(135deg, ${T.color.secondary} 0%, #1a2d5f 100%)`,
              }}
            >
              <div className="relative flex flex-1 flex-col overflow-hidden p-[50px] text-white">
                {/* Decorative circles */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -ml-16 -mb-16"></div>

                <div className="relative z-10">
                  {/* <h2
                    className={`${T.font.family} font-bold text-[1.75rem] md:text-[2rem] mb-2`}
                  >
                    ASRAM College Of Nursing
                  </h2> */}
                  <h3
                    className={`${T.font.family} font-bold text-[1.25rem] md:text-[1.5rem] mb-[50px] text-blue-100`}
                  >
                    {NURSING_COLLEGE_CONTACT.name}
                  </h3>

                  {/* Address */}
                  <div className="flex gap-4 mb-[40px] group hover:translate-x-2 transition-transform duration-300">
                    <svg
                      className="w-6 h-6 flex-shrink-0 mt-1 text-[#00D9D9]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                    <div>
                      <p className={`${T.font.family} font-semibold text-[0.9rem] mb-1`}>
                        Address
                      </p>
                      <p className={`${T.font.family} text-[0.95rem] leading-[1.6] text-blue-50`}>
                        {NURSING_COLLEGE_CONTACT.addressLines[0]}
                        <br />
                        {NURSING_COLLEGE_CONTACT.addressLines[1]}
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex gap-4 mb-[40px] group hover:translate-x-2 transition-transform duration-300">
                    <svg
                      className="w-6 h-6 flex-shrink-0 mt-1 text-[#00D9D9]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <div>
                      <p className={`${T.font.family} font-semibold text-[0.9rem] mb-1`}>
                        Phone
                      </p>
                      <p className={`${T.font.family} text-[0.95rem] leading-[1.6] text-blue-50`}>
                        {NURSING_COLLEGE_CONTACT.phones.map((phone, index) => (
                          <span key={phone.tel}>
                            {index > 0 ? ", " : null}
                            <a
                              href={`tel:${phone.tel}`}
                              className="no-underline hover:text-white"
                            >
                              {phone.display}
                            </a>
                          </span>
                        ))}
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex gap-4 group hover:translate-x-2 transition-transform duration-300">
                    <svg
                      className="w-6 h-6 flex-shrink-0 mt-1 text-[#00D9D9]"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <div>
                      <p className={`${T.font.family} font-semibold text-[0.9rem] mb-1`}>
                        Email
                      </p>
                      <p className={`${T.font.family} text-[0.95rem] leading-[1.6] text-blue-50`}>
                        <a
                          href={`mailto:${NURSING_COLLEGE_CONTACT.email}`}
                          className="no-underline hover:text-white"
                        >
                          {NURSING_COLLEGE_CONTACT.email}
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Website — hidden per request
                  <div className="flex gap-4 mt-[40px] group hover:translate-x-2 transition-transform duration-300">
                    ...
                  </div>
                  */}
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="flex h-full flex-col">
            <div className="flex h-full min-h-full flex-col rounded-2xl border-2 border-[#223F7F] bg-white p-[50px] shadow-2xl">
              <form onSubmit={handleSubmit} className="flex h-full flex-1 flex-col space-y-6">
                {/* Name */}
                <div className="group">
                  <label
                    className={`${T.font.family} block text-sm font-semibold text-gray-700 mb-2`}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    maxLength={FIELD_LIMITS.name}
                    className={`w-full px-6 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008C8C]/20 text-[0.95rem] placeholder-gray-400 transition-all duration-300 ${T.font.family} ${
                      errors.name
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#008C8C] group-hover:border-gray-300"
                    }`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18.101 12.93a1 1 0 00-1.414-1.414L10 16.586l-4.95-4.95a1 1 0 00-1.414 1.414l5.657 5.657a1 1 0 001.414 0l9.192-9.192z" clipRule="evenodd" />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* Email */}
                  <div className="group min-w-0">
                  <label
                    className={`${T.font.family} block text-sm font-semibold text-gray-700 mb-2`}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    maxLength={FIELD_LIMITS.email}
                    className={`w-full px-6 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008C8C]/20 text-[0.95rem] placeholder-gray-400 transition-all duration-300 ${T.font.family} ${
                      errors.email
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#008C8C] group-hover:border-gray-300"
                    }`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18.101 12.93a1 1 0 00-1.414-1.414L10 16.586l-4.95-4.95a1 1 0 00-1.414 1.414l5.657 5.657a1 1 0 001.414 0l9.192-9.192z" clipRule="evenodd" />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>

                  {/* Phone */}
                  <div className="group min-w-0">
                  <label
                    className={`${T.font.family} block text-sm font-semibold text-gray-700 mb-2`}
                  >
                    Phone Number <span className="text-gray-400 font-normal"></span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    maxLength={FIELD_LIMITS.phone}
                    className={`w-full px-6 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008C8C]/20 text-[0.95rem] placeholder-gray-400 transition-all duration-300 ${T.font.family} ${
                      errors.phone
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#008C8C] group-hover:border-gray-300"
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18.101 12.93a1 1 0 00-1.414-1.414L10 16.586l-4.95-4.95a1 1 0 00-1.414 1.414l5.657 5.657a1 1 0 001.414 0l9.192-9.192z" clipRule="evenodd" />
                      </svg>
                      {errors.phone}
                    </p>
                  )}
                  </div>
                </div>

                {/* Message */}
                <div className="group flex min-h-[140px] flex-1 flex-col">
                  <label
                    className={`${T.font.family} block text-sm font-semibold text-gray-700 mb-2`}
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows="5"
                    maxLength={FIELD_LIMITS.message}
                    className={`min-h-[140px] w-full flex-1 px-6 py-3 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#008C8C]/20 text-[0.95rem] placeholder-gray-400 resize-none transition-all duration-300 ${T.font.family} ${
                      errors.message
                        ? "border-red-400 focus:border-red-500"
                        : "border-gray-200 focus:border-[#008C8C] group-hover:border-gray-300"
                    }`}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18.101 12.93a1 1 0 00-1.414-1.414L10 16.586l-4.95-4.95a1 1 0 00-1.414 1.414l5.657 5.657a1 1 0 001.414 0l9.192-9.192z" clipRule="evenodd" />
                      </svg>
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl text-green-700 text-center font-semibold flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span>{statusMessage || DEFAULT_SUCCESS_MESSAGE}</span>
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="p-4 bg-gradient-to-r from-red-50 to-rose-50 border-2 border-red-300 rounded-xl text-red-700 text-center font-semibold flex items-center justify-center gap-2">
                    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span>{statusMessage || DEFAULT_ERROR_MESSAGE}</span>
                  </div>
                )}

                {/* Submit Button */}
                <div className="mt-auto flex justify-center pt-6">
                  <style>{`
                    .contact-form-button {
                      border: none;
                      background: linear-gradient(135deg, ${T.color.secondary} 0%, #1a2d5f 100%);
                      color: white;
                      padding: 14px 48px;
                      border-radius: 12px;
                      font-weight: 700;
                      font-size: 1.05rem;
                      font-family: var(--asram-font, "Montserrat"), sans-serif;
                      transition: all 0.3s ease;
                      cursor: pointer;
                      box-shadow: 0 10px 30px rgba(34, 63, 127, 0.3);
                      position: relative;
                      overflow: hidden;
                      letter-spacing: 0.5px;
                      text-transform: uppercase;
                    }
                    .contact-form-button::before {
                      content: '';
                      position: absolute;
                      top: 0;
                      left: -100%;
                      width: 100%;
                      height: 100%;
                      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
                      transition: left 0.5s ease;
                    }
                    .contact-form-button:hover:not(:disabled)::before {
                      left: 100%;
                    }
                    .contact-form-button:hover:not(:disabled) {
                      transform: translateY(-3px);
                      box-shadow: 0 15px 40px rgba(34, 63, 127, 0.4);
                      background: linear-gradient(135deg, #1a2d5f 0%, ${T.color.secondary} 100%);
                    }
                    .contact-form-button:active:not(:disabled) {
                      transform: translateY(-1px);
                    }
                    .contact-form-button:disabled {
                      background: linear-gradient(135deg, #ccc 0%, #aaa 100%);
                      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
                      cursor: not-allowed;
                      opacity: 0.7;
                    }
                  `}</style>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`contact-form-button ${T.font.family}`}
                  >
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </PageSection>
    </div>
  );
};

export default McContactUsPage;
