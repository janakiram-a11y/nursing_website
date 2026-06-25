import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import LoadingScreen from "@/components/loader/LoadingScreen";
import PersonalDetails from "./personaldetails";
import JobExperience from "./jobexperience";
import ReviewApplication from "./reviewapplication";
import ApplicationSuccessModal from "./ApplicationSuccessModal";
import { fetchCareersPageDataForSite, submitCareerApplication } from "@/services/contentApi";

const RecruitmentForm = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);
  const [jobs, setJobs] = useState([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [submitState, setSubmitState] = useState({
    isSubmitting: false,
    error: "",
    success: "",
  });
  const [successModal, setSuccessModal] = useState({
    open: false,
    applicationId: "",
  });

  const [formData, setFormData] = useState({
    appliedRole: "",
    appliedDepartment: "",
    // Personal details
    firstName: "",
    lastName: "",
    dob: "",
    gender: "",
    maritalStatus: "",
    category: "",
    religion: "",
    workingInAsram: "",
    criminalCases: "",
    alumniStudent: "",
    differentlyAbled: "",
    howKnowAsram: "",

    // Education details
    highestQualification: "",
    specialization: "",
    university: "",
    yearOfPassing: "",
    percentageCgpa: "",
    modeOfStudy: "",
    country: "",
    doctoralStatus: "",
    netSletSet: "",
    certifications: "",

    // Job experience
    isFresher: "",
    totalExpYears: "",
    totalExpMonths: "",
    currentOrganization: "",
    currentDesignation: "",
    currentLocation: "",
    currentSalary: "",
    expectedSalary: "",
    noticePeriod: "",

    // Past experiences
    pastExperiences: [],

    // Uploads
    resume: null,
    photo: null,
    govtId: null,
    signature: null,

    // Declarations
    declarationJob: false,
    declarationReview: false,
  });

  useEffect(() => {
    let active = true;
    setIsLoadingJobs(true);

    fetchCareersPageDataForSite()
      .then((content) => {
        if (!active) return;
        setJobs(Array.isArray(content?.jobs) ? content.jobs : []);
      })
      .catch(() => {
        if (!active) return;
        setJobs([]);
      })
      .finally(() => {
        if (active) setIsLoadingJobs(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const selectedJob = useMemo(
    () => jobs.find((job) => String(job.id) === String(jobId)) || null,
    [jobs, jobId]
  );

  useEffect(() => {
    if (!selectedJob) return;

    setFormData((prev) => ({
      ...prev,
      appliedRole: selectedJob.title || "",
      appliedDepartment: selectedJob.department || "",
    }));
  }, [selectedJob]);

  const updateFormData = (field, value) => {
    if (submitState.error || submitState.success) {
      setSubmitState((prev) => ({ ...prev, error: "", success: "" }));
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitApplication = async () => {
    const requiredChecks = [
      ["firstName", "First name"],
      ["lastName", "Last name"],
      ["dob", "Date of birth"],
      ["gender", "Gender"],
      ["maritalStatus", "Marital status"],
      ["category", "Category"],
      ["religion", "Religion"],
      ["workingInAsram", "Working in ASRAM"],
      ["criminalCases", "Pending criminal cases"],
      ["alumniStudent", "Alumni student"],
      ["differentlyAbled", "Differently abled"],
      ["howKnowAsram", "How do you know about ASRAM"],
      ["highestQualification", "Highest qualification"],
      ["specialization", "Specialization"],
      ["university", "University / Institution"],
      ["yearOfPassing", "Year of passing"],
      ["percentageCgpa", "Percentage / CGPA"],
      ["modeOfStudy", "Mode of study"],
    ];

    const missing = requiredChecks.find(([key]) => !String(formData[key] ?? "").trim());
    if (missing) {
      setSubmitState({
        isSubmitting: false,
        error: `${missing[1]} is required before submitting the application.`,
        success: "",
      });
      return;
    }

    if (!formData.resume) {
      setSubmitState({
        isSubmitting: false,
        error: "Please upload your resume before submitting.",
        success: "",
      });
      return;
    }

    if (!formData.declarationJob || !formData.declarationReview) {
      setSubmitState({
        isSubmitting: false,
        error: "Please accept both declarations before submitting the application.",
        success: "",
      });
      return;
    }

    setSubmitState({ isSubmitting: true, error: "", success: "" });

    const isFresher = formData.isFresher === "Yes";
    const totalExperienceYears = isFresher
      ? "0"
      : String(formData.totalExpYears ?? "").trim() || "0";
    const totalExperienceMonths = isFresher
      ? "0"
      : String(formData.totalExpMonths ?? "").trim() || "0";

    try {
      const response = await submitCareerApplication({
        appliedRoleTitle: formData.appliedRole || selectedJob?.title || "",
        department: formData.appliedDepartment || selectedJob?.department || "",
        firstName: formData.firstName,
        lastName: formData.lastName,
        dateOfBirth: formData.dob,
        gender: formData.gender,
        maritalStatus: formData.maritalStatus,
        category: formData.category,
        religion: formData.religion,
        workingInAsram: formData.workingInAsram,
        pendingCriminalCases: formData.criminalCases,
        alumniAsram: formData.alumniStudent,
        differentlyAbled: formData.differentlyAbled,
        howKnowAsram: formData.howKnowAsram,
        highestQualification: formData.highestQualification,
        specialization: formData.specialization,
        universityInstitution: formData.university,
        yearOfPassing: formData.yearOfPassing,
        percentageCgpa: formData.percentageCgpa,
        modeOfStudy: formData.modeOfStudy,
        country: formData.country,
        doctoralStatus: formData.doctoralStatus,
        netSletSet: formData.netSletSet,
        certifications: formData.certifications,
        isFresher: formData.isFresher,
        totalExperienceYears,
        totalExperienceMonths,
        currentOrganization: isFresher ? "" : formData.currentOrganization,
        currentDesignation: isFresher ? "" : formData.currentDesignation,
        currentLocation: isFresher ? "" : formData.currentLocation,
        currentGrossSalaryPA: isFresher ? "" : formData.currentSalary,
        expectedSalaryPA: formData.expectedSalary,
        noticePeriodDays: isFresher ? "0" : formData.noticePeriod,
        pastExperiences: isFresher
          ? []
          : formData.pastExperiences.map((item) => ({
              organizationName: item.organization || "",
              designation: item.designation || "",
              location: item.location || "",
              fromDate: item.fromDate || "",
              toDate: item.toDate || "",
            })),
        declarationAccepted: formData.declarationJob && formData.declarationReview,
        resume: formData.resume,
        passportPhoto: formData.photo,
        idProof: formData.govtId,
        signature: formData.signature,
      });

      const applicationId = String(response?.data?.id ?? "").trim();
      const isSuccess = Boolean(response?.success) && Boolean(applicationId);

      setSubmitState({
        isSubmitting: false,
        error: "",
        success: response?.message || "Application submitted successfully.",
      });

      if (isSuccess) {
        setSuccessModal({ open: true, applicationId });
      }
    } catch (error) {
      setSubmitState({
        isSubmitting: false,
        error: error instanceof Error ? error.message : "Failed to submit application.",
        success: "",
      });
    }
  };

  const renderTab = () => {
    switch (activeTab) {
      case 0:
        return (
          <PersonalDetails
            formData={formData}
            updateFormData={updateFormData}
            onNext={() => setActiveTab(1)}
            selectedJob={selectedJob}
          />
        );
      case 1:
        return (
          <JobExperience
            formData={formData}
            updateFormData={updateFormData}
            onBack={() => setActiveTab(0)}
            onNext={() => setActiveTab(2)}
          />
        );
      case 2:
        return (
          <ReviewApplication
            formData={formData}
            updateFormData={updateFormData}
            onBack={() => setActiveTab(1)}
            onTabChange={setActiveTab}
            selectedJob={selectedJob}
            onSubmit={handleSubmitApplication}
            submitState={submitState}
          />
        );
      default:
        return (
          <PersonalDetails
            formData={formData}
            updateFormData={updateFormData}
            onNext={() => setActiveTab(1)}
            selectedJob={selectedJob}
          />
        );
    }
  };

  const handleCloseSuccess = () => {
    setSuccessModal({ open: false, applicationId: "" });
    navigate("/careers");
  };

  if (isLoadingJobs) {
    return <LoadingScreen />;
  }

  return (
    <>
      {renderTab()}
      <ApplicationSuccessModal
        open={successModal.open}
        applicationId={successModal.applicationId}
        onClose={handleCloseSuccess}
      />
    </>
  );
};

export default RecruitmentForm;
