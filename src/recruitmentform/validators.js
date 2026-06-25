const NAME_RE = /^[A-Za-z][A-Za-z .'-]*$/;
const PERCENTAGE_RE = /^\d+(\.\d{1,2})?$/;

const isBlank = (value) => !String(value ?? "").trim();

const ageInYears = (dob) => {
    const birth = new Date(dob);
    if (Number.isNaN(birth.getTime())) return -1;
    const now = new Date();
    let age = now.getFullYear() - birth.getFullYear();
    const m = now.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age -= 1;
    return age;
};

export const validatePersonalDetails = (formData) => {
    const errors = {};

    if (isBlank(formData.firstName)) errors.firstName = "First name is required.";
    else if (!NAME_RE.test(formData.firstName.trim())) errors.firstName = "Use letters only.";

    if (isBlank(formData.lastName)) errors.lastName = "Last name is required.";
    else if (!NAME_RE.test(formData.lastName.trim())) errors.lastName = "Use letters only.";

    if (isBlank(formData.dob)) {
        errors.dob = "Date of birth is required.";
    } else {
        const birth = new Date(formData.dob);
        const now = new Date();
        if (Number.isNaN(birth.getTime())) errors.dob = "Enter a valid date.";
        else if (birth >= now) errors.dob = "Date of birth must be in the past.";
        else {
            const age = ageInYears(formData.dob);
            if (age < 16) errors.dob = "Applicant must be at least 16 years old.";
            else if (age > 80) errors.dob = "Enter a valid date of birth.";
        }
    }

    if (isBlank(formData.gender)) errors.gender = "Select gender.";
    if (isBlank(formData.maritalStatus)) errors.maritalStatus = "Select marital status.";
    if (isBlank(formData.category)) errors.category = "Select category.";
    if (isBlank(formData.religion)) errors.religion = "Select religion.";
    if (isBlank(formData.workingInAsram)) errors.workingInAsram = "Select an option.";
    if (isBlank(formData.criminalCases)) errors.criminalCases = "Select an option.";
    if (isBlank(formData.alumniStudent)) errors.alumniStudent = "Select an option.";
    if (isBlank(formData.differentlyAbled)) errors.differentlyAbled = "Select an option.";
    if (isBlank(formData.howKnowAsram)) errors.howKnowAsram = "Select an option.";

    if (isBlank(formData.highestQualification)) errors.highestQualification = "Select qualification.";
    if (isBlank(formData.specialization)) errors.specialization = "Specialization is required.";
    if (isBlank(formData.university)) errors.university = "University / Institution is required.";
    if (isBlank(formData.yearOfPassing)) errors.yearOfPassing = "Select year of passing.";

    if (isBlank(formData.percentageCgpa)) {
        errors.percentageCgpa = "Percentage / CGPA is required.";
    } else {
        const raw = String(formData.percentageCgpa).trim();
        if (!PERCENTAGE_RE.test(raw)) errors.percentageCgpa = "Enter a valid number.";
        else {
            const n = Number(raw);
            if (n < 0 || n > 100) errors.percentageCgpa = "Enter a value between 0 and 100.";
        }
    }

    if (isBlank(formData.modeOfStudy)) errors.modeOfStudy = "Select mode of study.";
    if (isBlank(formData.country)) errors.country = "Select country.";

    return errors;
};

const FILE_RULES = {
    resume: {
        label: "Resume / CV",
        accept: [".pdf", ".doc", ".docx"],
        maxBytes: 5 * 1024 * 1024,
        maxLabel: "5 MB",
    },
    photo: {
        label: "Passport photo",
        accept: [".jpg", ".jpeg", ".png"],
        maxBytes: 2 * 1024 * 1024,
        maxLabel: "2 MB",
    },
    govtId: {
        label: "Govt. ID proof",
        accept: [".pdf", ".jpg", ".jpeg"],
        maxBytes: 5 * 1024 * 1024,
        maxLabel: "5 MB",
    },
    signature: {
        label: "Signature",
        accept: [".jpg", ".jpeg", ".png"],
        maxBytes: 2 * 1024 * 1024,
        maxLabel: "2 MB",
    },
};

export const validateUploadFile = (field, file) => {
    const rule = FILE_RULES[field];
    if (!rule || !file) return "";
    const name = String(file.name || "").toLowerCase();
    const extOk = rule.accept.some((ext) => name.endsWith(ext));
    if (!extOk) return `Upload a ${rule.accept.join(", ")} file.`;
    if (file.size > rule.maxBytes) return `File must be under ${rule.maxLabel}.`;
    return "";
};

export const validateJobExperience = (formData) => {
    const errors = {};

    const resume = formData.resume;
    if (!resume) {
        errors.resume = `${FILE_RULES.resume.label} is required.`;
    } else {
        const msg = validateUploadFile("resume", resume);
        if (msg) errors.resume = msg;
    }

    if (!formData.declarationJob) errors.declarationJob = "Please accept the declaration.";

    return errors;
};

