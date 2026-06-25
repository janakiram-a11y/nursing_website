import { useEffect, useMemo, useState } from "react";
import {
    getProgramList,
    sortProgramsForOfferedSection,
    mapProgramsToOfferedProps,
    canonicalProgramCollegeType,
} from "@/services/contentApi";

/**
 * Loads APPROVED PROGRAM rows whose `contentData.collegeType` matches this page only
 * (medical | nursing | allied_sciences), and whose `contentData.programType` is set (draft/legacy rows without it are omitted).
 * Each remaining CMS row is a card; Learn more uses `?id=` so the detail page shows that row only.
 * Until loaded or on empty/error, returns `fallbackPrograms`.
 */
export function useProgramsOfferedFromCms(collegeType, routeBase, fallbackPrograms) {
    const [cmsRows, setCmsRows] = useState(null);

    useEffect(() => {
        let mounted = true;
        (async () => {
            try {
                const want = canonicalProgramCollegeType(collegeType);
                const list = await getProgramList({ collegeType, requireProgramType: true });
                if (!mounted) return;
                const strict = want ? list.filter((p) => p.collegeType === want) : list;
                const sorted = sortProgramsForOfferedSection(strict, collegeType);
                setCmsRows(sorted);
            } catch {
                if (mounted) setCmsRows([]);
            }
        })();
        return () => {
            mounted = false;
        };
    }, [collegeType]);

    const programs = useMemo(() => {
        if (cmsRows === null) return fallbackPrograms;
        if (!cmsRows.length) return fallbackPrograms;
        return mapProgramsToOfferedProps(cmsRows, routeBase);
    }, [cmsRows, routeBase, fallbackPrograms]);

    return programs;
}
