/** Fee particulars for academic year 2025-26 — from 2025-26 fees particulars (1).pdf */

export const NURSING_FEES_ACADEMIC_YEAR = "2025-26";

export const NURSING_FEES_PDF = "/2025-26%20fees%20particulars%20(1).pdf";

export const NURSING_FEES_INTRO = `ASRAM College of Nursing fee particulars for the academic year ${NURSING_FEES_ACADEMIC_YEAR}, as notified for convener and management quota programmes. Amounts are per year unless otherwise specified.`;

export const NURSING_FEES_FOOTER =
  "Fee particulars are subject to revision as per university, government, and institutional notifications for the respective academic year.";

function amt(value) {
  if (!value || value === "-") return "—";
  return `₹${value}`;
}

/** @typedef {{ label: string, firstYear: string, laterYears: string, isTotal?: boolean }} FeeRow */

/**
 * @typedef {{
 *   id: string;
 *   programme: string;
 *   quota: string;
 *   feeType: string;
 *   rows: FeeRow[];
 *   notes?: string[];
 * }} FeeSchedule
 */

/** @type {FeeSchedule[]} */
export const NURSING_FEE_SCHEDULES = [
  {
    id: "bsc-convener-college",
    programme: "B.Sc. Nursing",
    quota: "Convener Quota",
    feeType: "College Fee",
    rows: [
      { label: "Application & Registration Fees", firstYear: "10,000", laterYears: "-" },
      { label: "Tuition Fee", firstYear: "40,000", laterYears: "40,000" },
      { label: "Special Fee", firstYear: "10,000", laterYears: "4,500" },
      { label: "Caution Deposit (Refundable)", firstYear: "2,500", laterYears: "-" },
      { label: "SNA", firstYear: "2,000", laterYears: "-" },
      { label: "Total", firstYear: "64,500", laterYears: "44,500", isTotal: true },
    ],
  },
  {
    id: "bsc-convener-hostel",
    programme: "B.Sc. Nursing",
    quota: "Convener Quota",
    feeType: "Hostel Fee",
    rows: [
      { label: "Admission & Registration Fees", firstYear: "1,000", laterYears: "-" },
      { label: "Refundable Caution Deposit", firstYear: "2,000", laterYears: "-" },
      { label: "Hostel Fees", firstYear: "25,000", laterYears: "25,000" },
      { label: "Total", firstYear: "28,000", laterYears: "25,000", isTotal: true },
    ],
  },
  {
    id: "pbbsc-convener-basic",
    programme: "Post Basic B.Sc. Nursing",
    quota: "Convener Quota",
    feeType: "Fee Particulars (University Allotment)",
    rows: [
      { label: "Allotment Letter", firstYear: "5,600", laterYears: "-" },
      { label: "Tuition Fee", firstYear: "19,000", laterYears: "19,000" },
      { label: "Sub Total", firstYear: "24,600", laterYears: "19,000", isTotal: true },
      { label: "Hostel", firstYear: "25,000", laterYears: "25,000" },
      { label: "Total", firstYear: "49,600", laterYears: "34,000", isTotal: true },
    ],
    notes: ["Mess fees and other charges are borne by the student."],
  },
  {
    id: "pbbsc-convener",
    programme: "Post Basic B.Sc. Nursing",
    quota: "Convener Quota",
    feeType: "Fee Particulars (Institutional)",
    rows: [
      { label: "Registration & Admission Fees", firstYear: "25,000", laterYears: "-" },
      { label: "Tuition Fee", firstYear: "19,000", laterYears: "19,000" },
      { label: "Transport", firstYear: "11,000", laterYears: "15,000" },
      { label: "Skill Lab", firstYear: "5,000", laterYears: "8,000" },
      { label: "Caution Deposit (Refundable)", firstYear: "2,500", laterYears: "3,000" },
      { label: "TNAI", firstYear: "3,000", laterYears: "-" },
      { label: "Sub Total", firstYear: "65,500", laterYears: "45,000", isTotal: true },
      { label: "Hostel", firstYear: "25,000", laterYears: "25,000" },
      { label: "Total", firstYear: "90,500", laterYears: "70,000", isTotal: true },
    ],
    notes: ["Mess fees and other charges are borne by the student."],
  },
  {
    id: "pbbsc-management",
    programme: "Post Basic B.Sc. Nursing",
    quota: "Management Quota",
    feeType: "Fee Particulars",
    rows: [
      { label: "Registration & Admission Fees", firstYear: "25,000", laterYears: "-" },
      { label: "Tuition Fee", firstYear: "65,000", laterYears: "60,000" },
      { label: "Transport", firstYear: "10,000", laterYears: "15,000" },
      { label: "Skill Lab", firstYear: "5,000", laterYears: "8,000" },
      { label: "Caution Deposit (Refundable)", firstYear: "-", laterYears: "2,500" },
      { label: "Sub Total", firstYear: "1,05,000", laterYears: "85,500", isTotal: true },
      { label: "Hostel", firstYear: "25,000", laterYears: "25,000" },
      { label: "Total", firstYear: "1,30,000", laterYears: "1,10,500", isTotal: true },
    ],
    notes: [
      "University allotment fees, food, and other charges are borne by the student.",
    ],
  },
  {
    id: "msc-convener",
    programme: "M.Sc. Nursing",
    quota: "Convener Quota",
    feeType: "Fee Particulars",
    rows: [
      { label: "Registration & Admission Fees", firstYear: "10,000", laterYears: "-" },
      { label: "Tuition Fee", firstYear: "85,000", laterYears: "85,000" },
      { label: "Special Fee", firstYear: "10,000", laterYears: "5,000" },
      { label: "Caution Deposit (Refundable)", firstYear: "2,500", laterYears: "-" },
      { label: "TNAI", firstYear: "3,000", laterYears: "-" },
      { label: "Sub Total", firstYear: "1,10,500", laterYears: "90,000", isTotal: true },
      { label: "Hostel", firstYear: "25,000", laterYears: "25,000" },
      { label: "Total", firstYear: "1,35,500", laterYears: "1,15,000", isTotal: true },
    ],
    notes: ["Mess fees and other charges are borne by the student."],
  },
  {
    id: "msc-management",
    programme: "M.Sc. Nursing",
    quota: "Management Quota",
    feeType: "Fee Particulars",
    rows: [
      { label: "Registration & Admission Fees", firstYear: "5,000", laterYears: "-" },
      { label: "Tuition Fee", firstYear: "85,000", laterYears: "85,000" },
      { label: "Special Fee", firstYear: "20,000", laterYears: "25,000" },
      { label: "Transport", firstYear: "10,000", laterYears: "10,000" },
      { label: "Skill Lab", firstYear: "10,000", laterYears: "10,000" },
      { label: "Sub Total", firstYear: "1,30,000", laterYears: "1,30,000", isTotal: true },
      { label: "Hostel", firstYear: "25,000", laterYears: "25,000" },
      { label: "Total", firstYear: "1,55,000", laterYears: "1,55,000", isTotal: true },
    ],
    notes: [
      "University allotment fees, food, and other charges are borne by the student.",
    ],
  },
];

export function formatFeeAmount(value) {
  return amt(value);
}

export function feeScheduleToTableRows(schedule) {
  return schedule.rows.map((row, index) => ({
    id: `${schedule.id}-${index}`,
    particulars: row.label,
    firstYear: formatFeeAmount(row.firstYear),
    laterYears: formatFeeAmount(row.laterYears),
    isTotal: Boolean(row.isTotal),
  }));
}
