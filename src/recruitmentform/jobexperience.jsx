import React, { useState, useRef } from "react";
import {
  LuFileText,
  LuArrowLeft,
  LuUpload,
  LuCheck,
} from "react-icons/lu";
import "./jobexperience.css";
import { validateJobExperience, validateUploadFile } from "./validators";

const errorStyle = {
  color: "#b42318",
  fontSize: "12px",
  marginTop: "6px",
  lineHeight: 1.3,
};

const FieldError = ({ message }) =>
  message ? <div style={errorStyle} role="alert">{message}</div> : null;

const JobExperience = ({ formData, updateFormData, onBack, onNext }) => {
  const [errors, setErrors] = useState({});
  const resumeRef = useRef(null);

  const setField = (field, value) => {
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    updateFormData(field, value);
  };

  const handleFileChange = (field, file) => {
    const message = validateUploadFile(field, file);
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[field] = message;
      else delete next[field];
      return next;
    });
    if (message) {
      updateFormData(field, null);
      return;
    }
    updateFormData(field, file);
  };

  const handleNext = () => {
    const validationErrors = validateJobExperience(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onNext();
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const renderResumeUpload = () => {
    const file = formData.resume;
    return (
      <div className="field">
        <label className="label">
          Resume / CV <span className="required">*</span>
        </label>
        <input
          type="file"
          ref={resumeRef}
          accept=".pdf,.doc,.docx"
          style={{ display: "none" }}
          onChange={(e) => {
            if (e.target.files[0]) handleFileChange("resume", e.target.files[0]);
          }}
        />
        <div
          className={`upload-card ${file ? "uploaded" : ""}`}
          onClick={() => resumeRef.current?.click()}
          style={{ cursor: "pointer" }}
        >
          {file ? (
            <>
              <div className="upload-check">
                <LuCheck style={{ fontSize: "20px", color: "#2f8f57" }} />
              </div>
              <div className="upload-title" style={{ color: "#2f8f57" }}>
                {file.name}
              </div>
              <div className="upload-sub">
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </div>
            </>
          ) : (
            <>
              <div
                style={{
                  width: "24px",
                  height: "24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <LuFileText style={{ fontSize: "24px", color: "var(--primary)" }} />
              </div>
              <div className="upload-title">
                <LuUpload style={{ fontSize: "14px", marginRight: "4px" }} />
                Click to upload
              </div>
              <div className="upload-sub">PDF or DOCX (Max 5MB)</div>
            </>
          )}
        </div>
        <FieldError message={errors.resume} />
      </div>
    );
  };

  return (
    <div
      className="export-wrapper"
      style={{
        width: "100%",
        minHeight: "812px",
        paddingTop: "30px",
        position: "relative",
        fontFamily: "var(--font-family-body)",
        backgroundColor: "var(--background)",
      }}
    >
      <div className="screen" id="screen-root">
        <main className="main-content" id="main-content">
          <section className="careers-hero" id="careers-hero">
            <div className="careers-hero-chip">ASRAM Hiring</div>
            <h1 className="careers-hero-title">Careers</h1>
            <p className="careers-hero-copy">
              Upload your resume to move your application forward.
            </p>
          </section>

          <section className="top-shell" id="top-shell">
            <div className="tabs" id="tabs">
              <div className="tab" id="tab-part-1">
                1. Personal &amp; Education details
              </div>
              <div className="tab active" id="tab-part-2">
                2. Job Experiences &amp; uploads
              </div>
              <div className="tab" id="tab-review-application">
                3. Review Application
              </div>
            </div>
            <div className="progress-copy" id="progress-copy">
              Upload your resume and accept the declaration before reviewing your
              complete application in the final step.
            </div>
          </section>

          <section className="section-card" id="uploads-section">
            <div className="section-header">Resume upload</div>
            <div className="section-body">
              <div
                className="upload-grid"
                id="upload-grid"
                style={{
                  gridTemplateColumns: "minmax(0, 320px)",
                  maxWidth: "320px",
                }}
              >
                {renderResumeUpload()}
              </div>

              <div
                className="section-divider"
                id="declaration-divider"
                style={{ marginTop: "28px" }}
              >
                Declaration
              </div>
              <label className="checkbox-wrap" id="checkbox-wrap" style={{ cursor: "pointer" }}>
                <input
                  type="checkbox"
                  className="checkbox-input"
                  checked={formData.declarationJob}
                  onChange={(e) =>
                    setField("declarationJob", e.target.checked)
                  }
                  style={{ display: "none" }}
                />
                <div className={`checkbox ${formData.declarationJob ? "checked" : ""}`}></div>
                <div className="checkbox-label">
                  I hereby declare that all the information provided by me in
                  this application is true, complete, and correct to the best of
                  my knowledge and belief. I understand that any
                  misrepresentation or omission of facts may result in the
                  rejection of my application or termination of employment at
                  ASRAM.
                </div>
              </label>
              <FieldError message={errors.declarationJob} />

              <div className="footer-actions" id="footer-actions">
                <div
                  className="btn btn-secondary"
                  id="back-button"
                  onClick={onBack}
                  style={{ cursor: "pointer" }}
                >
                  <LuArrowLeft
                    style={{ fontSize: "14px", marginRight: "6px" }}
                  />
                  Back to Details
                </div>
                <div
                  className="btn btn-success"
                  id="review-button"
                  onClick={handleNext}
                  style={{ cursor: "pointer" }}
                >
                  Save &amp; Next
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default JobExperience;
