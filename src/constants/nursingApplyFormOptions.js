/** Course & state options (admissionnursing.com apply form). */
export const NURSING_APPLY_COURSE_OPTIONS = [
  { value: "", label: "Course" },
  { value: "bsc-nursing", label: "BS.c Nursing" },
  { value: "pb-bsc-nursing", label: "PB.BSc Nursing" },
  { value: "msc-nursing", label: "MS.c Nursing" },
  { value: "gnm-nursing", label: "GNM Nursing" },
  { value: "anm-nursing", label: "ANM Nursing" },
  { value: "other", label: "Other" },
];

export const NURSING_APPLY_STATE_OPTIONS = [
  { value: "", label: "State" },
  { value: "aiq", label: "AIQ" },
  { value: "andhra-pradesh", label: "Andhra Pradesh" },
  { value: "arunachal-pradesh", label: "Arunachal Pradesh" },
  { value: "assam", label: "Assam" },
  { value: "bihar", label: "Bihar" },
  { value: "chandigarh", label: "Chandigarh" },
  { value: "chhattisgarh", label: "Chhattisgarh" },
  { value: "delhi", label: "Delhi" },
  { value: "goa", label: "Goa" },
  { value: "gujarat", label: "Gujarat" },
  { value: "haryana", label: "Haryana" },
  { value: "himachal-pradesh", label: "Himachal Pradesh" },
  { value: "jammu-kashmir", label: "Jammu and Kashmir" },
  { value: "jharkhand", label: "Jharkhand" },
  { value: "karnataka", label: "Karnataka" },
  { value: "kerala", label: "Kerala" },
  { value: "madhya-pradesh", label: "Madhya Pradesh" },
  { value: "maharashtra", label: "Maharashtra" },
  { value: "manipur", label: "Manipur" },
  { value: "meghalaya", label: "Meghalaya" },
  { value: "mizoram", label: "Mizoram" },
  { value: "odisha", label: "Odisha" },
  { value: "puducherry", label: "Puducherry" },
  { value: "punjab", label: "Punjab" },
  { value: "rajasthan", label: "Rajasthan" },
  { value: "sikkim", label: "Sikkim" },
  { value: "tamil-nadu", label: "Tamil Nadu" },
  { value: "telangana", label: "Telangana" },
  { value: "tripura", label: "Tripura" },
  { value: "uttarakhand", label: "Uttarakhand" },
  { value: "uttar-pradesh", label: "Uttar Pradesh" },
  { value: "west-bengal", label: "West Bengal" },
];

export const labelForApplyOption = (options, value) =>
  options.find((o) => o.value === value)?.label || value;
