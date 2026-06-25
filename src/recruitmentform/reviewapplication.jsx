import React, { useEffect, useRef } from "react";
import { LuPencil, LuFileText } from "react-icons/lu";
import "./reviewapplication.css";

const EMPTY = "-";

const ReviewApplication = ({
  formData,
  updateFormData,
  onBack,
  onTabChange,
  selectedJob,
  onSubmit,
  submitState,
}) => {
  const statusRef = useRef(null);
  const statusError = submitState?.error || "";
  const statusSuccess = submitState?.success || "";
  const isSubmitting = Boolean(submitState?.isSubmitting);
  const appliedRole = formData.appliedRole || selectedJob?.title || EMPTY;
  const appliedDepartment =
    formData.appliedDepartment || selectedJob?.department || EMPTY;

  useEffect(() => {
    if ((statusError || statusSuccess) && statusRef.current) {
      statusRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [statusError, statusSuccess]);

  const fileLabel = { resume: "Resume / CV" };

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
              Review everything carefully before submitting your ASRAM careers application.
            </p>
          </section>

          <section className="top-shell" id="top-shell">
            <div className="tabs" id="tabs">
              <div className="tab" id="tab-part-1">
                1. Personal &amp; Education details
              </div>
              <div className="tab" id="tab-part-2">
                2. Job Experiences &amp; uploads
              </div>
              <div className="tab active" id="tab-review">
                3. Review Application
              </div>
            </div>
            <div className="progress-copy" id="progress-copy">
              Please review your complete application details carefully before
              making the final submission. You can go back and edit if
              necessary.
            </div>
          </section>

          <section className="section-card" id="application-summary-card">
            <div className="section-header">Application Summary</div>
            <div className="section-body">
              <div className="review-section" id="personal-details-section">
                <div className="review-header">
                  <div className="review-title">Personal Details</div>
                  <div
                    className="edit-link"
                    onClick={() => onTabChange(0)}
                    style={{ cursor: "pointer" }}
                  >
                    <LuPencil style={{ fontSize: "12px" }} />
                    Edit
                  </div>
                </div>
                <div className="review-grid">
                  <div className="review-item">
                    <div className="review-label">Applied Role</div>
                    <div className="review-value">{appliedRole}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Department</div>
                    <div className="review-value">{appliedDepartment}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Full Name</div>
                    <div className="review-value">
                      {formData.firstName || formData.lastName
                        ? `${formData.firstName} ${formData.lastName}`.trim()
                        : EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Date of Birth</div>
                    <div className="review-value">
                      {formData.dob
                        ? new Date(formData.dob).toLocaleDateString("en-IN")
                        : EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Gender</div>
                    <div className="review-value">{formData.gender || EMPTY}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Marital Status</div>
                    <div className="review-value">
                      {formData.maritalStatus || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Category</div>
                    <div className="review-value">{formData.category || EMPTY}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Religion</div>
                    <div className="review-value">{formData.religion || EMPTY}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Working in ASRAM</div>
                    <div className="review-value">
                      {formData.workingInAsram || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Alumni Student</div>
                    <div className="review-value">
                      {formData.alumniStudent || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Differently Abled</div>
                    <div className="review-value">
                      {formData.differentlyAbled || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">How Know About ASRAM</div>
                    <div className="review-value">
                      {formData.howKnowAsram || EMPTY}
                    </div>
                  </div>
                </div>
              </div>

              <div className="review-section" id="education-details-section">
                <div className="review-header">
                  <div className="review-title">Education Details</div>
                  <div
                    className="edit-link"
                    onClick={() => onTabChange(0)}
                    style={{ cursor: "pointer" }}
                  >
                    <LuPencil style={{ fontSize: "12px" }} />
                    Edit
                  </div>
                </div>
                <div className="review-grid">
                  <div className="review-item">
                    <div className="review-label">Highest Qualification</div>
                    <div className="review-value">
                      {formData.highestQualification || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Specialization</div>
                    <div className="review-value">
                      {formData.specialization || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">University/Institute</div>
                    <div className="review-value">{formData.university || EMPTY}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Year of Passing</div>
                    <div className="review-value">
                      {formData.yearOfPassing || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Percentage / CGPA</div>
                    <div className="review-value">
                      {formData.percentageCgpa || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Mode of Study</div>
                    <div className="review-value">{formData.modeOfStudy || EMPTY}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Country</div>
                    <div className="review-value">{formData.country || EMPTY}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Doctoral Status</div>
                    <div className="review-value">
                      {formData.doctoralStatus || EMPTY}
                    </div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">NET / SLET / SET</div>
                    <div className="review-value">{formData.netSletSet || EMPTY}</div>
                  </div>
                  <div className="review-item">
                    <div className="review-label">Certifications</div>
                    <div className="review-value">
                      {formData.certifications || EMPTY}
                    </div>
                  </div>
                </div>
              </div>

              <div className="review-section" id="documents-section">
                <div className="review-header">
                  <div className="review-title">Uploaded Documents</div>
                  <div
                    className="edit-link"
                    onClick={() => onTabChange(1)}
                    style={{ cursor: "pointer" }}
                  >
                    Edit
                  </div>
                </div>
                <div className="file-grid">
                  <div className="file-card" key="resume">
                    <div className="file-icon">
                      <LuFileText style={{ fontSize: "16px", color: "var(--primary)" }} />
                    </div>
                    <div className="file-info">
                      <div className="file-name">
                        {formData.resume
                          ? formData.resume.name
                          : `No ${fileLabel.resume}`}
                      </div>
                      <div className="file-size">
                        {formData.resume
                          ? `${(formData.resume.size / (1024 * 1024)).toFixed(2)} MB`
                          : "Not uploaded"}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="confirm-card" id="confirm-card">
            <div ref={statusRef} />
            {statusError ? (
              <div
                style={{
                  marginBottom: "16px",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  backgroundColor: "#fff1f2",
                  border: "1px solid #fecdd3",
                  color: "#9f1239",
                  fontSize: "14px",
                  lineHeight: 1.5,
                }}
              >
                {statusError}
              </div>
            ) : null}
            {statusSuccess ? (
              <div
                style={{
                  marginBottom: "16px",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  backgroundColor: "#ecfdf3",
                  border: "1px solid #bbf7d0",
                  color: "#166534",
                  fontSize: "14px",
                  lineHeight: 1.5,
                }}
              >
                {statusSuccess}
              </div>
            ) : null}
            <label
              className="checkbox-row"
              id="checkbox-row"
              style={{ cursor: "pointer" }}
            >
              <input
                type="checkbox"
                checked={formData.declarationReview}
                onChange={(e) =>
                  updateFormData("declarationReview", e.target.checked)
                }
                style={{ display: "none" }}
              />
              <div
                className={`checkbox ${formData.declarationReview ? "checked" : ""}`}
              ></div>
              <div className="checkbox-copy">
                I have reviewed all the details and confirm that they are
                accurate. I hereby declare that the information provided is
                true, complete, and correct to the best of my knowledge and
                belief. I understand that any misrepresentation may result in
                the rejection of my application.
              </div>
            </label>
            <div className="footer-actions" id="footer-actions">
              <button
                type="button"
                className="btn btn-secondary"
                id="back-button"
                onClick={onBack}
                style={{ cursor: "pointer" }}
              >
                Back to Edit
              </button>
              <button
                type="button"
                className="btn btn-primary submit-btn"
                id="submit-button"
                onClick={isSubmitting ? undefined : onSubmit}
                style={{ cursor: "pointer" }}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Application"}
              </button>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ReviewApplication;
