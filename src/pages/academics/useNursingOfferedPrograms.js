import { useMemo } from "react";
import { PROGRAM_COLLEGE_TYPES } from "@/services/contentApi";
import { nursingPrograms } from "@/data/nursingPrograms";
import { useProgramsOfferedFromCms } from "./useProgramsOfferedFromCms";

/** Hidden from Programs Offered grids (detail routes may still exist). */
export const EXCLUDED_NURSING_OFFERED_SLUGS = new Set([
  "nurse-practitioner-critical-care",
  "phd-nursing",
]);

export const slugFromOfferedProgram = (program) => {
  if (program?.slug) return program.slug;
  const last = String(program?.path || "")
    .split("/")
    .filter(Boolean)
    .pop();
  return last || "";
};

const NURSING_OFFERED_FALLBACK = nursingPrograms
  .filter((program) => !EXCLUDED_NURSING_OFFERED_SLUGS.has(program.slug))
  .map((program) => ({
    ...program,
    path: `/nursing-academics/${program.slug}`,
  }));

export function useNursingOfferedPrograms() {
  const raw = useProgramsOfferedFromCms(
    PROGRAM_COLLEGE_TYPES.NURSING,
    "/nursing-academics",
    NURSING_OFFERED_FALLBACK
  );
  return useMemo(
    () =>
      raw.filter((p) => !EXCLUDED_NURSING_OFFERED_SLUGS.has(slugFromOfferedProgram(p))),
    [raw]
  );
}
