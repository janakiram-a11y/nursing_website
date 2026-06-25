import React, { useState } from "react";
import { T } from "@/theme";
import CustomDropdown from "@/components/common/CustomDropdown";
import { submitPublicContact } from "@/services/contentApi";
import {
  NURSING_APPLY_COURSE_OPTIONS,
  NURSING_APPLY_STATE_OPTIONS,
  labelForApplyOption,
} from "@/constants/nursingApplyFormOptions";

const DEFAULT_SUCCESS_MESSAGE =
  "Your application has been submitted. We will get back to you soon.";
const DEFAULT_ERROR_MESSAGE = "Failed to send. Please try again.";

const FIELD_LIMITS = {
  name: 300,
  email: 320,
  phone: 40,
  message: 20000,
};

const inputClass = (hasError) =>
  `w-full rounded-lg border bg-[#f4f4f4] px-4 py-3 text-[0.95rem] text-[#191919] placeholder:italic placeholder:text-[#9CA3AF] transition-colors focus:outline-none focus:ring-2 focus:ring-[#223F7F]/20 ${T.font.family} ${
    hasError ? "border-red-400 focus:border-red-500" : "border-transparent focus:border-[#223F7F]"
  }`;

const FieldError = ({ message }) =>
  message ? <p className={`${T.font.family} mt-1 text-sm text-red-500`}>{message}</p> : null;

const NursingApplyForm = ({ className = "" }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    state: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState("");
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePhone = (phone) => {
    const digits = phone.replace(/[^\d]/g, "");
    return digits.length >= 7 && digits.length <= 15;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    const nameTrimmed = formData.name.trim();
    if (!nameTrimmed) newErrors.name = "Name is required";
    else if (nameTrimmed.length > FIELD_LIMITS.name) {
      newErrors.name = `Name must be at most ${FIELD_LIMITS.name} characters`;
    }

    const emailTrimmed = formData.email.trim();
    if (!emailTrimmed) newErrors.email = "Email is required";
    else if (!validateEmail(emailTrimmed)) newErrors.email = "Please enter a valid email address";

    const phoneTrimmed = formData.phone.trim();
    if (!phoneTrimmed) newErrors.phone = "Phone number is required";
    else if (!validatePhone(phoneTrimmed)) newErrors.phone = "Please enter a valid phone number";

    if (!formData.course) newErrors.course = "Please select a course";
    if (!formData.state) newErrors.state = "Please select a state";

    const messageTrimmed = formData.message.trim();
    if (!messageTrimmed) newErrors.message = "Message is required";
    else if (messageTrimmed.length > FIELD_LIMITS.message) {
      newErrors.message = `Message must be at most ${FIELD_LIMITS.message} characters`;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const courseLabel = labelForApplyOption(NURSING_APPLY_COURSE_OPTIONS, formData.course);
    const stateLabel = labelForApplyOption(NURSING_APPLY_STATE_OPTIONS, formData.state);

    setIsSubmitting(true);
    setSubmitStatus(null);
    setStatusMessage("");

    try {
      const result = await submitPublicContact({
        fullName: nameTrimmed,
        email: emailTrimmed,
        phone: phoneTrimmed,
        subject: `Nursing application: ${courseLabel} | ${stateLabel}`,
        message: `Course: ${courseLabel}\nState: ${stateLabel}\n\n${messageTrimmed}`,
      });

      setSubmitStatus("success");
      setStatusMessage(
        (result && typeof result.message === "string" && result.message.trim()) ||
          DEFAULT_SUCCESS_MESSAGE
      );
      setFormData({ name: "", email: "", phone: "", course: "", state: "", message: "" });
      setTimeout(() => {
        setSubmitStatus(null);
        setStatusMessage("");
      }, 8000);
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

  const courseDropdownOptions = NURSING_APPLY_COURSE_OPTIONS.filter((o) => o.value !== "");
  const stateDropdownOptions = NURSING_APPLY_STATE_OPTIONS.filter((o) => o.value !== "");

  return (
    <div className={`w-full min-w-0 ${className}`.trim()}>
      <form onSubmit={handleSubmit} className="w-full space-y-5">
        <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={`${T.font.family} mb-2 block text-sm font-semibold text-[#374151]`}>
              Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="e.g Mr.John"
              value={formData.name}
              onChange={handleChange}
              maxLength={FIELD_LIMITS.name}
              className={inputClass(errors.name)}
            />
            <FieldError message={errors.name} />
          </div>

          <div>
            <label className={`${T.font.family} mb-2 block text-sm font-semibold text-[#374151]`}>
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              maxLength={FIELD_LIMITS.email}
              className={inputClass(errors.email)}
            />
            <FieldError message={errors.email} />
          </div>

          <div>
            <label className={`${T.font.family} mb-2 block text-sm font-semibold text-[#374151]`}>
              Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter phone number"
              value={formData.phone}
              onChange={handleChange}
              maxLength={FIELD_LIMITS.phone}
              className={inputClass(errors.phone)}
            />
            <FieldError message={errors.phone} />
          </div>

          <div>
            <label className={`${T.font.family} mb-2 block text-sm font-semibold text-[#374151]`}>
              Course
            </label>
            <CustomDropdown
              options={courseDropdownOptions}
              value={formData.course}
              onChange={(value) => {
                setFormData((prev) => ({ ...prev, course: value }));
                if (errors.course) setErrors((prev) => ({ ...prev, course: "" }));
              }}
              placeholder="Course"
              className="w-full"
              compact
            />
            <FieldError message={errors.course} />
          </div>

          <div>
            <label className={`${T.font.family} mb-2 block text-sm font-semibold text-[#374151]`}>
              State
            </label>
            <CustomDropdown
              options={stateDropdownOptions}
              value={formData.state}
              onChange={(value) => {
                setFormData((prev) => ({ ...prev, state: value }));
                if (errors.state) setErrors((prev) => ({ ...prev, state: "" }));
              }}
              placeholder="State"
              className="w-full"
            />
            <FieldError message={errors.state} />
          </div>

          <div>
            <label className={`${T.font.family} mb-2 block text-sm font-semibold text-[#374151]`}>
              Message
            </label>
            <textarea
              name="message"
              placeholder="Enter your message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              maxLength={FIELD_LIMITS.message}
              className={`${inputClass(errors.message)} min-h-[120px] resize-y`}
            />
            <FieldError message={errors.message} />
          </div>
        </div>

        {submitStatus === "success" && (
          <div
            className={`${T.font.family} flex items-start gap-3 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800`}
            role="status"
          >
            <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden>
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span className="text-[0.9375rem] leading-relaxed">
              {statusMessage || DEFAULT_SUCCESS_MESSAGE}
            </span>
          </div>
        )}

        {submitStatus === "error" && (
          <div
            className={`${T.font.family} rounded-lg border border-red-300 bg-red-50 p-4 text-center text-red-700`}
            role="alert"
          >
            {statusMessage || DEFAULT_ERROR_MESSAGE}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className={`${T.font.family} w-full rounded-lg bg-[#223F7F] px-6 py-3.5 text-[1rem] font-semibold text-white transition hover:bg-[#1a3266] disabled:cursor-not-allowed disabled:opacity-70`}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default NursingApplyForm;
