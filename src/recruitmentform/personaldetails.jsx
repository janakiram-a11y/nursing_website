import React, { useState } from "react";
import "./personaldetails.css";
import { validatePersonalDetails } from "./validators";

const errorStyle = {
  color: "#b42318",
  fontSize: "12px",
  marginTop: "6px",
  lineHeight: 1.3,
};

const FieldError = ({ message }) =>
  message ? <div style={errorStyle} role="alert">{message}</div> : null;

const PersonalDetails = ({ formData, updateFormData, onNext, selectedJob }) => {
  const [errors, setErrors] = useState({});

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

  const handleNext = () => {
    const validationErrors = validatePersonalDetails(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onNext();
    } else if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const appliedRole =
    formData.appliedRole ||
    selectedJob?.title ||
    "Selected role will appear here";
  const appliedDepartment =
    formData.appliedDepartment ||
    selectedJob?.department ||
    "Department details will appear here";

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
              Complete your job application to explore career opportunities and take the next step in your professional journey.
            </p>
          </section>

          <section className="top-shell" id="top-shell">
            <div className="tabs" id="tabs">
              <div className="tab active" id="tab-part-1">
                1. Personal &amp; Education details
              </div>
              <div className="tab" id="tab-part-2">
                2. Job Experiences &amp; uploads
              </div>
              <div className="tab" id="tab-review-application">
                3. Review Application
              </div>
            </div>
            <div className="progress-copy" id="progress-copy">
              Complete the first section before uploading your resume and
              reviewing your application.
            </div>
          </section>

          <section className="section-card" id="application-details-section">
            <div className="section-header">Application details</div>
            <div className="section-body">
              <div className="application-banner" id="application-banner">
                <div className="application-copy" id="application-copy">
                  <div className="application-label">Selected role</div>
                  <div className="application-role">{appliedRole}</div>
                  <div className="application-meta">{appliedDepartment}</div>
                </div>
                {/* Role Selected badge — hidden per request
                <div className="btn" id="role-selected-badge">
                  Role Selected
                </motion.div>
                */}
              </div>
            </div>
          </section>

          <div className="form-layout" id="form-layout">
            <section className="section-card" id="personal-details-section">
              <div className="section-header">Personal details</div>
              <div className="section-body">
                <div className="panel-group" id="personal-top-panels">
                  <div className="inner-panel" id="basic-personal-panel">
                    <div className="inner-panel-title">Basic information</div>
                    <div className="grid-2" id="personal-basic-grid">
                      <div className="field">
                        <label className="label">
                          First name <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className="input-box"
                          placeholder="First name in block letters"
                          value={formData.firstName}
                          onChange={(e) =>
                            setField("firstName", e.target.value)
                          }
                        />
                        <FieldError message={errors.firstName} />
                      </div>
                      <div className="field">
                        <label className="label">
                          Last name <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className="input-box"
                          placeholder="Last name in block letters"
                          value={formData.lastName}
                          onChange={(e) =>
                            setField("lastName", e.target.value)
                          }
                        />
                        <FieldError message={errors.lastName} />
                      </div>
                      <div className="field span-2">
                        <label className="label">
                          Date of birth <span className="required">*</span>
                        </label>
                        <input
                          type="date"
                          className="input-box"
                          max={new Date().toISOString().slice(0, 10)}
                          value={formData.dob}
                          onChange={(e) =>
                            setField("dob", e.target.value)
                          }
                        />
                        <FieldError message={errors.dob} />
                      </div>
                    </div>
                  </div>

                  <div className="inner-panel" id="profile-personal-panel">
                    <div className="inner-panel-title">Profile information</div>
                    <div className="grid-2" id="personal-profile-grid">
                      <div className="field">
                        <label className="label">
                          Gender <span className="required">*</span>
                        </label>
                        <div className="radio-row">
                          {["Male", "Female", "Others"].map((opt) => (
                            <label className="radio-item" key={opt}>
                              <input
                                type="radio"
                                name="gender"
                                className="radio-input"
                                value={opt}
                                checked={formData.gender === opt}
                                onChange={(e) =>
                                  setField("gender", e.target.value)
                                }
                              />
                              <span className="radio-custom"></span>
                              {opt}
                            </label>
                          ))}
                        </div>
                        <FieldError message={errors.gender} />
                      </div>
                      <div className="field">
                        <label className="label">
                          Marital status <span className="required">*</span>
                        </label>
                        <div className="radio-row">
                          {["Single", "Married"].map((opt) => (
                            <label className="radio-item" key={opt}>
                              <input
                                type="radio"
                                name="maritalStatus"
                                className="radio-input"
                                value={opt}
                                checked={formData.maritalStatus === opt}
                                onChange={(e) =>
                                  setField("maritalStatus", e.target.value)
                                }
                              />
                              <span className="radio-custom"></span>
                              {opt}
                            </label>
                          ))}
                        </div>
                        <FieldError message={errors.maritalStatus} />
                      </div>
                      <div className="field">
                        <label className="label">
                          Category <span className="required">*</span>
                        </label>
                        <select
                          className="select-box"
                          value={formData.category}
                          onChange={(e) =>
                            setField("category", e.target.value)
                          }
                        >
                          <option value="">Select</option>
                          <option value="General">General</option>
                          <option value="OBC">OBC</option>
                          <option value="SC">SC</option>
                          <option value="ST">ST</option>
                          <option value="EWS">EWS</option>
                        </select>
                        <FieldError message={errors.category} />
                      </div>
                      <div className="field">
                        <label className="label">
                          Religion <span className="required">*</span>
                        </label>
                        <select
                          className="select-box"
                          value={formData.religion}
                          onChange={(e) =>
                            setField("religion", e.target.value)
                          }
                        >
                          <option value="">Select</option>
                          <option value="Hindu">Hindu</option>
                          <option value="Muslim">Muslim</option>
                          <option value="Christian">Christian</option>
                          <option value="Sikh">Sikh</option>
                          <option value="Buddhist">Buddhist</option>
                          <option value="Jain">Jain</option>
                          <option value="Others">Others</option>
                        </select>
                        <FieldError message={errors.religion} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="section-divider" id="other-personal-divider">
                  Additional personal information
                </div>
                <div className="grid-3" id="personal-grid-middle">
                  <div className="field">
                    <label className="label">
                      Are you working in ASRAM ?{" "}
                      <span className="required">*</span>
                    </label>
                    <div className="radio-row">
                      {["Yes", "No"].map((opt) => (
                        <label className="radio-item" key={opt}>
                          <input
                            type="radio"
                            name="workingInAsram"
                            className="radio-input"
                            value={opt}
                            checked={formData.workingInAsram === opt}
                            onChange={(e) =>
                              setField("workingInAsram", e.target.value)
                            }
                          />
                          <span className="radio-custom"></span>
                          {opt}
                        </label>
                      ))}
                    </div>
                    <FieldError message={errors.workingInAsram} />
                  </div>
                  <div className="field">
                    <label className="label">
                      Any pending criminal cases against you ?{" "}
                      <span className="required">*</span>
                    </label>
                    <div className="radio-row">
                      {["Yes", "No"].map((opt) => (
                        <label className="radio-item" key={opt}>
                          <input
                            type="radio"
                            name="criminalCases"
                            className="radio-input"
                            value={opt}
                            checked={formData.criminalCases === opt}
                            onChange={(e) =>
                              setField("criminalCases", e.target.value)
                            }
                          />
                          <span className="radio-custom"></span>
                          {opt}
                        </label>
                      ))}
                    </div>
                    <FieldError message={errors.criminalCases} />
                  </div>
                  <div className="field">
                    <label className="label">
                      Alumni of ASRAM?{" "}
                      <span className="required">*</span>
                    </label>
                    <div className="radio-row">
                      {["Yes", "No"].map((opt) => (
                        <label className="radio-item" key={opt}>
                          <input
                            type="radio"
                            name="alumniStudent"
                            className="radio-input"
                            value={opt}
                            checked={formData.alumniStudent === opt}
                            onChange={(e) =>
                              setField("alumniStudent", e.target.value)
                            }
                          />
                          <span className="radio-custom"></span>
                          {opt}
                        </label>
                      ))}
                    </div>
                    <FieldError message={errors.alumniStudent} />
                  </div>
                </div>
                <div
                  className="grid-2"
                  id="personal-grid-bottom"
                  style={{ marginTop: "16px" }}
                >
                  <div className="field">
                    <label className="label">
                      Differently abled <span className="required">*</span>
                    </label>
                    <select
                      className="select-box"
                      value={formData.differentlyAbled}
                      onChange={(e) =>
                        setField("differentlyAbled", e.target.value)
                      }
                    >
                      <option value="">Select</option>
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                    <FieldError message={errors.differentlyAbled} />
                  </div>
                  <div className="field">
                    <label className="label">
                      How do you know about ASRAM{" "}
                      <span className="required">*</span>
                    </label>
                    <select
                      className="select-box"
                      value={formData.howKnowAsram}
                      onChange={(e) =>
                        setField("howKnowAsram", e.target.value)
                      }
                    >
                      <option value="">Select</option>
                      <option value="Website">Website</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Newspaper">Newspaper</option>
                      <option value="Friend/Relative">Friend/Relative</option>
                      <option value="Job Portal">Job Portal</option>
                      <option value="Others">Others</option>
                    </select>
                    <FieldError message={errors.howKnowAsram} />
                  </div>
                </div>
              </div>
            </section>

            <section className="section-card" id="education-details-section">
              <div className="section-header">Education details</div>
              <div className="section-body">
                <div className="panel-group" id="education-top-panels">
                  <div className="inner-panel" id="highest-education-panel">
                    <div className="inner-panel-title">
                      Qualification details
                    </div>
                    <div className="grid-2" id="education-primary-grid">
                      <div className="field">
                        <label className="label">
                          Highest qualification{" "}
                          <span className="required">*</span>
                        </label>
                        <select
                          className="select-box"
                          value={formData.highestQualification}
                          onChange={(e) =>
                            setField(
                              "highestQualification",
                              e.target.value
                            )
                          }
                        >
                          <option value="">Select</option>
                          <option value="Ph.D">Ph.D</option>
                          <option value="M.D">M.D</option>
                          <option value="M.S">M.S</option>
                          <option value="M.Tech">M.Tech</option>
                          <option value="M.Sc">M.Sc</option>
                          <option value="MBA">MBA</option>
                          <option value="B.Tech">B.Tech</option>
                          <option value="B.Sc">B.Sc</option>
                          <option value="MBBS">MBBS</option>
                          <option value="Others">Others</option>
                        </select>
                        <FieldError message={errors.highestQualification} />
                      </div>
                      <div className="field">
                        <label className="label">
                          Specialization <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className="input-box"
                          placeholder="Enter specialization"
                          value={formData.specialization}
                          onChange={(e) =>
                            setField("specialization", e.target.value)
                          }
                        />
                        <FieldError message={errors.specialization} />
                      </div>
                      <div className="field span-2">
                        <label className="label">
                          University / Institution{" "}
                          <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className="input-box"
                          placeholder="Enter university name"
                          value={formData.university}
                          onChange={(e) =>
                            setField("university", e.target.value)
                          }
                        />
                        <FieldError message={errors.university} />
                      </div>
                    </div>
                  </div>

                  <div className="inner-panel" id="education-score-panel">
                    <div className="inner-panel-title">Study record</div>
                    <div className="grid-2" id="education-score-grid">
                      <div className="field">
                        <label className="label">
                          Year of passing <span className="required">*</span>
                        </label>
                        <select
                          className="select-box"
                          value={formData.yearOfPassing}
                          onChange={(e) =>
                            setField("yearOfPassing", e.target.value)
                          }
                        >
                          <option value="">Select</option>
                          {Array.from(
                            { length: 40 },
                            (_, i) => new Date().getFullYear() - i
                          ).map((year) => (
                            <option key={year} value={year}>
                              {year}
                            </option>
                          ))}
                        </select>
                        <FieldError message={errors.yearOfPassing} />
                      </div>
                      <div className="field">
                        <label className="label">
                          Percentage / CGPA <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          inputMode="decimal"
                          className="input-box"
                          placeholder="Enter score"
                          value={formData.percentageCgpa}
                          onChange={(e) =>
                            setField("percentageCgpa", e.target.value)
                          }
                        />
                        <FieldError message={errors.percentageCgpa} />
                      </div>
                      <div className="field">
                        <label className="label">
                          Mode of study <span className="required">*</span>
                        </label>
                        <select
                          className="select-box"
                          value={formData.modeOfStudy}
                          onChange={(e) =>
                            setField("modeOfStudy", e.target.value)
                          }
                        >
                          <option value="">Select</option>
                          <option value="Regular">Regular</option>
                          <option value="Distance">Distance</option>
                          <option value="Online">Online</option>
                          <option value="Part-time">Part-time</option>
                        </select>
                        <FieldError message={errors.modeOfStudy} />
                      </div>
                      <div className="field">
                        <label className="label">
                          Country <span className="required">*</span>
                        </label>
                        <select
                          className="select-box"
                          value={formData.country}
                          onChange={(e) =>
                            setField("country", e.target.value)
                          }
                        >
                          <option value="">Select</option>
                          <option value="India">India</option>
                          <option value="USA">USA</option>
                          <option value="UK">UK</option>
                          <option value="Canada">Canada</option>
                          <option value="Australia">Australia</option>
                          <option value="Others">Others</option>
                        </select>
                        <FieldError message={errors.country} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="section-divider" id="academic-info-divider">
                  Additional academic information
                </div>
                <div className="grid-3" id="education-grid-bottom">
                  <div className="field">
                    <label className="label">Doctoral status</label>
                    <select
                      className="select-box"
                      value={formData.doctoralStatus}
                      onChange={(e) =>
                        setField("doctoralStatus", e.target.value)
                      }
                    >
                      <option value="">Select</option>
                      <option value="Completed">Completed</option>
                      <option value="Pursuing">Pursuing</option>
                      <option value="Not Applicable">Not Applicable</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="label">
                      NET / SLET / SET qualification
                    </label>
                    <select
                      className="select-box"
                      value={formData.netSletSet}
                      onChange={(e) =>
                        setField("netSletSet", e.target.value)
                      }
                    >
                      <option value="">Select</option>
                      <option value="NET">NET</option>
                      <option value="SLET">SLET</option>
                      <option value="SET">SET</option>
                      <option value="None">None</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="label">Relevant certifications</label>
                    <input
                      type="text"
                      className="input-box"
                      placeholder="Add certifications if any"
                      value={formData.certifications}
                      onChange={(e) =>
                        setField("certifications", e.target.value)
                      }
                    />
                  </div>
                </div>
                <div className="footer-actions" id="footer-actions">
                  <div
                    className="btn"
                    id="next-button"
                    onClick={handleNext}
                    style={{ cursor: "pointer" }}
                  >
                    Save &amp; Next
                  </div>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PersonalDetails;
