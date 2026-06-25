import React from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { SectionHeading } from "@/components/nursing/NursingDocSection";
import { T } from "@/theme";
import {
  feeScheduleToTableRows,
  NURSING_FEES_ACADEMIC_YEAR,
  NURSING_FEES_FOOTER,
  NURSING_FEES_INTRO,
  NURSING_FEES_PDF,
  NURSING_FEE_SCHEDULES,
} from "@/data/nursingFees2025";

const prose = T.typography.sectionBodyJustify;

function FeeTable({ schedule }) {
  const rows = feeScheduleToTableRows(schedule);

  return (
    <div className="overflow-x-auto rounded-xl border border-[#eef0f4] shadow-sm">
      <table className="min-w-[480px] w-full text-left text-[0.875rem] md:text-[0.9375rem]">
        <thead className="bg-[#f1f5f9] text-[#223F7F]">
          <tr>
            <th className="px-4 py-3 font-semibold">S.No.</th>
            <th className="px-4 py-3 font-semibold">Particulars</th>
            <th className="px-4 py-3 font-semibold">1st Year (Per Year)</th>
            <th className="px-4 py-3 font-semibold">2nd Year Onwards (Per Year)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#eef0f4] bg-white text-[#374151]">
          {rows.map((row, index) => {
            const serial = rows.slice(0, index).filter((r) => !r.isTotal).length + 1;
            return (
            <tr
              key={row.id}
              className={row.isTotal ? "bg-[#f8fafc] font-semibold text-[#223F7F]" : ""}
            >
              <td className="px-4 py-3">{row.isTotal ? "" : serial}</td>
              <td className="px-4 py-3">{row.particulars}</td>
              <td className="px-4 py-3">{row.firstYear}</td>
              <td className="px-4 py-3">{row.laterYears}</td>
            </tr>
          );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default function FeeStructureSection({ bg = "bg-[#EEF2F7]" }) {
  const grouped = NURSING_FEE_SCHEDULES.reduce((acc, schedule) => {
    const key = `${schedule.programme} — ${schedule.quota}`;
    if (!acc[key]) acc[key] = [];
    acc[key].push(schedule);
    return acc;
  }, {});

  return (
    <PageSection bg={bg} paddingClass="py-[60px] md:py-[80px]">
      <SectionHeading
        eyebrow="Admissions"
        title={`Fee Particulars (${NURSING_FEES_ACADEMIC_YEAR})`}
        id="fee-structure"
      />

      <p className={`${prose} mb-[16px] w-full max-w-none`}>{NURSING_FEES_INTRO}</p>

      <p className={`${prose} mb-[32px] w-full max-w-none`}>
        <a
          href={NURSING_FEES_PDF}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#008C8C] underline underline-offset-2 hover:text-[#223F7F]"
        >
          Download official fee particulars PDF ({NURSING_FEES_ACADEMIC_YEAR})
        </a>
      </p>

      <div className="flex flex-col gap-[40px]">
        {Object.entries(grouped).map(([groupTitle, schedules]) => (
          <div key={groupTitle}>
            <h3
              className={`${T.font.family} mb-[20px] text-[1.25rem] font-bold text-[#223F7F] md:text-[1.375rem]`}
            >
              {groupTitle}
            </h3>

            <div className="flex flex-col gap-[24px]">
              {schedules.map((schedule) => (
                <div key={schedule.id}>
                  <h4
                    className={`${T.font.family} mb-[12px] text-[1rem] font-semibold text-[#008C8C] md:text-[1.0625rem]`}
                  >
                    {schedule.feeType}
                  </h4>
                  <FeeTable schedule={schedule} />
                  {schedule.notes?.length > 0 && (
                    <ul className={`${prose} mt-[12px] list-disc space-y-[8px] pl-5`}>
                      {schedule.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className={`${prose} mt-[32px] italic text-[#64748B]`}>{NURSING_FEES_FOOTER}</p>
    </PageSection>
  );
}
