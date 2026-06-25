import { getContentApiBaseUrl, resolveCmsAbsoluteUrl } from "@/config/contentApiBase";
import { DEFAULT_CAREERS_PAGE_DATA } from "@/data/careersPageDefaults.js";
import { officeProfilesBySlug } from "@/pages/offices/officeProfilesData.js";

const CONTENT_ROOT = "/content";

const toUrl = (path) => {
    const apiBase = getContentApiBaseUrl();
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    if (!apiBase) return normalizedPath;
    return `${apiBase}${normalizedPath}`;
};

const pickFirst = (obj, keys, fallback = "") => {
    for (const key of keys) {
        const value = obj?.[key];
        if (value !== undefined && value !== null && value !== "") return value;
    }
    return fallback;
};

const normalizeTextList = (value) => {
    if (!value) return [];
    if (Array.isArray(value)) return value.filter(Boolean).map(String);
    if (typeof value === "string") {
        return value
            .split(",")
            .map((item) => item.trim())
            .filter(Boolean);
    }
    return [];
};

const normalizeObjectList = (value) => (Array.isArray(value) ? value.filter((item) => item && typeof item === "object") : []);
const slugify = (value) =>
    String(value || "")
        .toLowerCase()
        .replace(/&/g, "and")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

const inferGroup = (raw) => {
    if (raw?.isLeadership === true) return "leadership";
    const sectionValue = String(
        pickFirst(raw, ["section", "category", "type", "group", "contentType"], "")
    ).toLowerCase();
    if (sectionValue.includes("leader")) return "leadership";
    return "faculty";
};

const hasText = (value) => typeof value === "string" && value.trim().length > 0;
const normalizeLooseText = (value) =>
    String(value || "")
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
const hasNonEmptyList = (list) =>
    Array.isArray(list) && list.some((item) => {
        if (typeof item === "string") return hasText(item);
        if (item && typeof item === "object") {
            return Object.values(item).some((v) => hasText(String(v || "")));
        }
        return false;
    });

const isMeaningfulFaculty = (item) =>
    Boolean(
        item?.id &&
        (
            hasText(item?.name) ||
            hasText(item?.role) ||
            hasText(item?.department) ||
            hasText(item?.qualifications) ||
            hasText(item?.specialty) ||
            hasText(item?.experience) ||
            hasText(item?.email) ||
            hasText(item?.image)
        )
    );

/** CMS list/detail: only publish faculty rows approved for the public site. */
const isApprovedFacultyRow = (raw) =>
    String(raw?.approvalStatus ?? "").trim().toUpperCase() === "APPROVED";

/** Nursing site: only show faculty rows tagged for ASRAM School of Nursing. */
const isNursingFacultyInstitutionRow = (raw) => {
    const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : raw;
    const institution = normalizeLooseText(
        pickFirst(data, ["collegeInstitution", "college", "institution"], "")
    );
    return institution === "asram school of nursing";
};

/** Departments: show APPROVED, or legacy rows with no status; hide explicit drafts/rejected. */
const isApprovedDepartmentRow = (raw) => {
    const s = String(raw?.approvalStatus ?? "").trim().toUpperCase();
    if (!s) return true;
    return s === "APPROVED";
};

/** UUID from CMS content id — used to choose GET /content/:id vs list-by-slug. */
const isCmsContentUuid = (value) =>
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
        String(value ?? "").trim()
    );

export const normalizeContentItem = (raw) => {
    const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : raw;
    const merged = { ...raw, ...data };
    const payloadEmail =
        (raw?.contentData && typeof raw.contentData === "object" ? raw.contentData.email : "") ||
        merged?.email;
    return {
        id: String(pickFirst(merged, ["id", "_id", "contentId", "facultyId", "slug"], "")),
        name: pickFirst(merged, ["name", "fullName", "title"], ""),
        role: pickFirst(merged, ["role", "designation", "position"], ""),
        department: pickFirst(merged, ["department", "school", "college"], ""),
        qualifications: pickFirst(merged, ["qualifications", "qualification"], ""),
        specialty: pickFirst(merged, ["specialty", "expertise", "areaOfExpertise", "specialization"], ""),
        experience: pickFirst(merged, ["experience", "yearsOfExperience"], ""),
        image: resolveCmsAbsoluteUrl(
            pickFirst(merged, ["image", "imageUrl", "profileImage", "thumbnail", "avatar"], "")
        ),
        email: pickFirst({ ...merged, email: payloadEmail }, ["email", "contactEmail"], ""),
        about: pickFirst(merged, ["about", "bio", "description"], ""),
        educationList: normalizeTextList(pickFirst(merged, ["educationList", "educations", "educationItems"], [])),
        publications: Array.isArray(merged?.publications) ? merged.publications : [],
        awards: Array.isArray(merged?.awards) ? merged.awards : [],
        education: normalizeObjectList(merged?.education),
        memberships: normalizeTextList(pickFirst(merged, ["memberships", "professionalMemberships"], [])),
        researchInterests: normalizeTextList(pickFirst(merged, ["researchInterests", "researchAreas"], [])),
        teachingResponsibilities: normalizeTextList(
            pickFirst(merged, ["teachingResponsibilities", "teachingDuties"], [])
        ),
        phone: pickFirst(merged, ["phone", "mobile", "contactPhone"], ""),
        office: pickFirst(merged, ["office", "officeLocation"], ""),
        consultationHours: pickFirst(merged, ["consultationHours"], ""),
        consultationHoursSat: pickFirst(merged, ["consultationHoursSat"], ""),
        group: inferGroup(merged),
        raw,
    };
};

const extractList = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.rows)) return payload.rows;
    if (Array.isArray(payload?.data?.rows)) return payload.data.rows;
    if (Array.isArray(payload?.data)) return payload.data;
    if (Array.isArray(payload?.items)) return payload.items;
    if (Array.isArray(payload?.content)) return payload.content;
    if (Array.isArray(payload?.result)) return payload.result;
    return [];
};

const extractItem = (payload) => {
    if (!payload || typeof payload !== "object") return null;
    if (payload.data && typeof payload.data === "object") return payload.data;
    if (payload.item && typeof payload.item === "object") return payload.item;
    if (payload.content && typeof payload.content === "object") return payload.content;
    return payload;
};

const getJson = async (path, query = {}) => {
    let url = toUrl(path);
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== null && String(value).length > 0) {
            params.append(key, String(value));
        }
    }
    const qs = params.toString();
    if (qs) {
        url += url.includes("?") ? `&${qs}` : `?${qs}`;
    }
    const response = await fetch(url, {
        method: "GET",
        headers: { Accept: "application/json" },
    });
    if (!response.ok) {
        throw new Error(`Request failed (${response.status})`);
    }
    return response.json();
};

export const getContentList = async () => {
    const payload = await getJson(CONTENT_ROOT, { type: "FACULTY" });
    return extractList(payload)
        .filter((item) => String(item?.contentType || "").toUpperCase() === "FACULTY")
        .filter(isApprovedFacultyRow)
        .filter(isNursingFacultyInstitutionRow)
        .map(normalizeContentItem)
        .filter(isMeaningfulFaculty);
};

export const getContentById = async (id) => {
    const payload = await getJson(`${CONTENT_ROOT}/${id}`);
    const item = extractItem(payload);
    if (!item) return null;
    if (String(item?.contentType || "").toUpperCase() === "FACULTY") {
        if (!isApprovedFacultyRow(item) || !isNursingFacultyInstitutionRow(item)) {
            return null;
        }
    }
    return normalizeContentItem(item);
};

const normalizeDepartmentItem = (raw) => {
    const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : raw;
    const title = pickFirst(data, ["departmentName"], "") || pickFirst(raw, ["title"], "");
    const rawSlug = pickFirst(data, ["slug", "departmentSlug"], "") || pickFirst(raw, ["slug"], "");
    let slug = "";
    if (hasText(rawSlug)) {
        const s = String(rawSlug).replace(/^\/+/, "").replace(/\/+$/, "");
        const last = s.includes("/") ? s.split("/").filter(Boolean).slice(-1)[0] : s;
        slug = slugify(last);
    }
    if (!slug) slug = slugify(title.replace(/^department of\s+/i, ""));
    return {
        id: String(pickFirst(raw, ["id", "_id"], "")),
        slug,
        title,
        collegeType: canonicalProgramCollegeType(pickFirst(data, ["collegeType"], "")),
        heroTitlePrefix: pickFirst(data, ["heroTitlePrefix"], ""),
        heroDescription: pickFirst(data, ["heroDescription"], ""),
        tagline: pickFirst(data, ["tagline"], ""),
        overview: pickFirst(data, ["overview"], ""),
        heroImageUrl: resolveCmsAbsoluteUrl(
            pickFirst(data, ["heroImageUrl", "heroImage", "listImageUrl", "cardImageUrl"], "")
        ),
        overviewImageUrl: resolveCmsAbsoluteUrl(pickFirst(data, ["overviewImageUrl"], "")),
        academics: normalizeObjectList(data?.academics),
        conferencesText: pickFirst(data, ["conferencesText"], ""),
        facilities: normalizeObjectList(data?.facilities),
        researchStats: normalizeObjectList(data?.researchStats),
        researchItems: normalizeObjectList(data?.researchItems),
        faculty: normalizeObjectList(data?.faculty).map((row) => {
            if (!row || typeof row !== "object") return row;
            const next = { ...row };
            for (const k of ["imageUrl", "image", "profileImage", "avatar", "thumbnail"]) {
                if (next[k]) next[k] = resolveCmsAbsoluteUrl(String(next[k]));
            }
            return next;
        }),
        bottomStats: normalizeObjectList(data?.bottomStats),
    };
};

/** List/detail: need a display name and a routable slug (slug may come from title). */
const isMeaningfulDepartment = (item) =>
    Boolean(
        item &&
        hasText(item?.slug) &&
        (hasText(item?.title) || hasText(item?.overview) || hasText(item?.tagline))
    );

export const getDepartmentList = async () => {
    const payload = await getJson(CONTENT_ROOT, { type: "DEPARTMENT" });
    return extractList(payload)
        .filter((item) => {
            const ct = String(item?.contentType || item?.type || "").toUpperCase();
            return !ct || ct === "DEPARTMENT";
        })
        .filter(isApprovedDepartmentRow)
        .map(normalizeDepartmentItem)
        .filter(isMeaningfulDepartment);
};

export const getDepartmentBySlug = async (slug) => {
    const list = await getDepartmentList();
    const normalized = slugify(slug);
    return list.find((d) => d.slug === normalized) || null;
};

/**
 * Single department by CMS id (same pattern as getContentById for faculty).
 */
export const getDepartmentById = async (id) => {
    const payload = await getJson(`${CONTENT_ROOT}/${id}`);
    const item = extractItem(payload);
    if (!item) return null;
    if (String(item?.contentType || "").toUpperCase() !== "DEPARTMENT") return null;
    if (!isApprovedDepartmentRow(item)) return null;
    return normalizeDepartmentItem(item);
};

/**
 * Route param may be a content UUID or a URL slug (legacy / bookmarked links).
 */
export const getDepartmentByRouteParam = async (param) => {
    const p = String(param ?? "").trim();
    if (!p) return null;
    if (isCmsContentUuid(p)) return getDepartmentById(p);
    return getDepartmentBySlug(p);
};

/** CMS `contentData.collegeType`: medical | nursing | allied_sciences */
export const PROGRAM_COLLEGE_TYPES = {
    MEDICAL: "medical",
    NURSING: "nursing",
    ALLIED_SCIENCES: "allied_sciences",
};

export const normalizeProgramCollegeType = (value) =>
    String(value ?? "")
        .trim()
        .toLowerCase()
        .replace(/[\s-]+/g, "_");

/**
 * Normalizes CMS `collegeType` to `medical` | `nursing` | `allied_sciences` (or other normalized string).
 * Used so list filters match the three academics pages exactly.
 */
export const canonicalProgramCollegeType = (value) => {
    const s = normalizeProgramCollegeType(value);
    if (!s) return "";
    if (s === PROGRAM_COLLEGE_TYPES.MEDICAL || s === "medicine") return PROGRAM_COLLEGE_TYPES.MEDICAL;
    if (s === PROGRAM_COLLEGE_TYPES.NURSING) return PROGRAM_COLLEGE_TYPES.NURSING;
    if (s === PROGRAM_COLLEGE_TYPES.ALLIED_SCIENCES) return PROGRAM_COLLEGE_TYPES.ALLIED_SCIENCES;
    if (s === "allied" || s === "alliedscience" || s === "allied_science" || s === "paramedical") {
        return PROGRAM_COLLEGE_TYPES.ALLIED_SCIENCES;
    }
    return s;
};

/** Same rules as collegeType; used for `contentData.programType` (e.g. medical_mbbs). */
export const normalizeProgramType = (value) =>
    String(value ?? "")
        .trim()
        .toLowerCase()
        .replace(/[\s-]+/g, "_");

/**
 * CMS `contentData.programType` → app route slug under medical-program-academics / nursing-acdemics / allied-acdemics.
 * Add aliases here when the CMS introduces new enum values.
 */
export const PROGRAM_TYPE_TO_ROUTE_SLUG = {
    medical_mbbs: "mbbs",
    medical_md_ms: "md-ms",
    medical_mdms: "md-ms",
    medical_dm_mch: "dm-mch",
    medical_dmmch: "dm-mch",
    nursing_bsc: "bsc-nursing",
    nursing_bsc_nursing: "bsc-nursing",
    nursing_gnm: "general-nursing-midwifery",
    nursing_general_nursing_midwifery: "general-nursing-midwifery",
    nursing_post_basic_bsc: "post-basic-bsc-nursing",
    nursing_pbbsc: "post-basic-bsc-nursing",
    nursing_msc_nursing: "msc-nursing",
    nursing_npcc: "nurse-practitioner-critical-care",
    nursing_nurse_practitioner_critical_care: "nurse-practitioner-critical-care",
    nursing_phd: "phd-nursing",
    nursing_phd_nursing: "phd-nursing",
    allied_bsc_paramedical_sciences: "bsc-paramedical-sciences",
    allied_bsc_paramedical: "bsc-paramedical-sciences",
    allied_general_paramedical: "general-paramedical-programs",
    allied_msc_paramedical_sciences: "msc-paramedical-sciences",
    allied_msc_paramedical: "msc-paramedical-sciences",
};

export const programTypeToRouteSlug = (programType) => {
    const k = normalizeProgramType(programType);
    if (!k) return null;
    return PROGRAM_TYPE_TO_ROUTE_SLUG[k] ?? null;
};

const ROUTE_SLUG_EXPECTED_PROGRAM_TYPES = (() => {
    /** @type {Record<string, string[]>} */
    const bySlug = {};
    for (const [pType, slug] of Object.entries(PROGRAM_TYPE_TO_ROUTE_SLUG)) {
        if (!bySlug[slug]) bySlug[slug] = [];
        bySlug[slug].push(pType);
    }
    return bySlug;
})();

const isApprovedProgramRow = (raw) => {
    const status = String(raw?.approvalStatus ?? "").trim().toUpperCase();
    if (!status) return true;
    return status === "APPROVED";
};

const inferProgramSlug = (name, collegeType = "") => {
    const n = String(name || "").toLowerCase();
    const ct = normalizeProgramCollegeType(collegeType);

    if (ct === PROGRAM_COLLEGE_TYPES.NURSING) {
        if (n.includes("gnm") || (n.includes("general") && n.includes("midwifery"))) return "general-nursing-midwifery";
        if ((n.includes("m.sc") || n.includes("msc") || n.includes("m.sc.")) && n.includes("nursing")) return "msc-nursing";
        if (
            (n.includes("post basic") || n.includes("post-basic") || n.includes("p.b.b.sc") || n.includes("pbbsc")) &&
            (n.includes("b.sc") || n.includes("bsc") || n.includes("nursing"))
        )
            return "post-basic-bsc-nursing";
        if (n.includes("npcc") || (n.includes("nurse practitioner") && n.includes("critical care"))) {
            return "nurse-practitioner-critical-care";
        }
        if (n.includes("ph.d") || n.includes("phd")) return "phd-nursing";
        if (
            ((n.includes("b.sc") || n.includes("bsc") || n.includes("b.sc.")) && n.includes("nursing")) ||
            n.includes("b.sc nursing")
        )
            return "bsc-nursing";
    }
    if (ct === PROGRAM_COLLEGE_TYPES.ALLIED_SCIENCES) {
        if (
            (n.includes("m.sc") || n.includes("msc") || n.includes("m.sc.")) &&
            (n.includes("paramedical") || n.includes("allied"))
        )
            return "msc-paramedical-sciences";
        if (
            (n.includes("b.sc") || n.includes("bsc") || n.includes("b.sc.")) &&
            (n.includes("paramedical") || n.includes("allied"))
        )
            return "bsc-paramedical-sciences";
        if (n.includes("general") && n.includes("paramedical")) return "general-paramedical-programs";
    }

    if (n.includes("mbbs")) return "mbbs";
    if (n.includes("dm") && n.includes("mch")) return "dm-mch";
    if ((n.includes("md") && n.includes("ms")) || n.includes("md/ms")) return "md-ms";
    return slugify(name);
};

const normalizeProgramItem = (raw) => {
    const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : raw;
    const programName = pickFirst(data, ["programName"], "") || pickFirst(raw, ["title"], "");
    const collegeType = canonicalProgramCollegeType(pickFirst(data, ["collegeType"], ""));
    const programType = normalizeProgramType(pickFirst(data, ["programType"], ""));
    const slugFromProgramType = programTypeToRouteSlug(programType);
    const slug = slugFromProgramType || inferProgramSlug(programName, collegeType);
    const infrastructureItems = normalizeObjectList(data?.infrastructureItems).map((item) => ({
        ...item,
        title: pickFirst(item, ["title"], ""),
        imageUrl: resolveCmsAbsoluteUrl(pickFirst(item, ["imageUrl", "image"], "")),
    }));
    return {
        id: String(pickFirst(raw, ["id", "_id"], "")),
        slug,
        collegeType,
        programType,
        programName,
        tagline: pickFirst(data, ["tagline"], ""),
        introTitle: pickFirst(data, ["introTitle"], ""),
        introDesc: pickFirst(data, ["introDesc"], ""),
        description: pickFirst(data, ["description"], ""),
        programYear: pickFirst(data, ["programYear"], ""),
        listingTag: pickFirst(data, ["listingTag", "cardTag", "programLevelLabel"], ""),
        introImageUrl: resolveCmsAbsoluteUrl(pickFirst(data, ["introImageUrl"], "")),
        statCards: normalizeObjectList(data?.statCards),
        showCurriculum: Boolean(data?.showCurriculum),
        curriculumPhases: normalizeObjectList(data?.curriculumPhases),
        infrastructureItems,
        admissionSteps: normalizeObjectList(data?.admissionSteps),
        admissionNote: pickFirst(data, ["admissionNote"], ""),
        updatedAt: String(pickFirst(raw, ["updatedAt"], "") || ""),
    };
};

const isMeaningfulProgram = (item) =>
    Boolean(item?.id && (item?.programName || item?.introTitle || item?.introDesc));

/**
 * @param {{ collegeType?: string; requireProgramType?: boolean }} [filters] — when set, only programs with matching `contentData.collegeType`; `requireProgramType` keeps only rows with non-empty `contentData.programType` (Programs Offered grids)
 */
export const getProgramList = async (filters = {}) => {
    const payload = await getJson(CONTENT_ROOT, { type: "PROGRAM" });
    const wantCt =
        filters.collegeType != null && String(filters.collegeType).trim() !== ""
            ? canonicalProgramCollegeType(filters.collegeType)
            : "";
    const requireProgramType = Boolean(filters.requireProgramType);
    return extractList(payload)
        .filter((item) => String(item?.contentType || "").toUpperCase() === "PROGRAM")
        .filter(isApprovedProgramRow)
        .map(normalizeProgramItem)
        .filter((item) => {
            if (!wantCt) return true;
            return item.collegeType === wantCt;
        })
        .filter(isMeaningfulProgram)
        .filter((item) => {
            if (!requireProgramType) return true;
            return Boolean(normalizeProgramType(item.programType));
        });
};

const pickProgramCandidateForSlug = (candidates, normalizedSlug) => {
    if (!candidates.length) return null;
    if (candidates.length === 1) return candidates[0];

    const expectedTypes = ROUTE_SLUG_EXPECTED_PROGRAM_TYPES[normalizedSlug];
    if (expectedTypes?.length) {
        const typed = candidates.filter((p) => {
            const pt = normalizeProgramType(p.programType);
            return pt && expectedTypes.includes(pt);
        });
        if (typed.length === 1) return typed[0];
        if (typed.length > 1) {
            return [...typed].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))[0];
        }
    }

    const withPt = candidates.filter((p) => normalizeProgramType(p.programType));
    if (withPt.length === 1) return withPt[0];
    if (withPt.length > 1) {
        return [...withPt].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))[0];
    }

    return [...candidates].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))[0];
};

/**
 * @param {string} slug — route slug (e.g. mbbs, bsc-nursing)
 * @param {{ collegeType?: string; programType?: string; id?: string }} [options] — `id` (CMS row id) loads that document exactly when present; collegeType scopes the list; programType disambiguates when no id
 */
export const getProgramBySlug = async (slug, options = {}) => {
    const list = await getProgramList(
        options.collegeType != null && String(options.collegeType).trim() !== ""
            ? { collegeType: options.collegeType }
            : {}
    );
    const normalized = slugify(String(slug ?? ""));
    const wantId = String(options.id || "").trim();
    if (wantId) {
        const byId = list.find((p) => p.id === wantId);
        if (!byId) return null;
        if (normalized && byId.slug !== normalized) return null;
        return byId;
    }

    const wantPt = normalizeProgramType(options.programType || "");
    if (wantPt) {
        const expectedSlug = programTypeToRouteSlug(wantPt);
        if (expectedSlug && expectedSlug !== normalized) {
            return null;
        }
        const byPt = list.find((p) => normalizeProgramType(p.programType) === wantPt);
        if (byPt) return byPt;
    }

    const candidates = list.filter((p) => p.slug === normalized);
    return pickProgramCandidateForSlug(candidates, normalized);
};

/** Slug display order for “Programs Offered” grids per college. */
export const OFFERED_SECTION_SLUG_ORDER = {
    [PROGRAM_COLLEGE_TYPES.MEDICAL]: ["mbbs", "md-ms", "dm-mch"],
    [PROGRAM_COLLEGE_TYPES.NURSING]: [
        "bsc-nursing",
        "post-basic-bsc-nursing",
        "msc-nursing",
        "general-nursing-midwifery",
    ],
    [PROGRAM_COLLEGE_TYPES.ALLIED_SCIENCES]: [
        "bsc-paramedical-sciences",
        "general-paramedical-programs",
        "msc-paramedical-sciences",
    ],
};

export const dedupeProgramsBySlugNewest = (programs) => {
    const sorted = [...programs].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
    const seen = new Set();
    const out = [];
    for (const p of sorted) {
        if (!p?.slug || seen.has(p.slug)) continue;
        seen.add(p.slug);
        out.push(p);
    }
    return out;
};

export const sortProgramsForOfferedSection = (programs, collegeType) => {
    const ct = normalizeProgramCollegeType(collegeType);
    const order = OFFERED_SECTION_SLUG_ORDER[ct] || [];
    const indexOfSlug = (slug) => {
        const i = order.indexOf(slug);
        return i === -1 ? 999 : i;
    };
    return [...programs].sort(
        (a, b) =>
            indexOfSlug(a.slug) - indexOfSlug(b.slug) ||
            String(b.updatedAt).localeCompare(String(a.updatedAt))
    );
};

const inferListingTagFromProgramType = (programType, collegeType) => {
    const k = normalizeProgramType(programType);
    const ct = normalizeProgramCollegeType(collegeType);
    if (k.includes("mbbs") || k.includes("bsc") || k.includes("undergrad")) return "Undergraduate";
    if (k.includes("gnm") || k.includes("general_paramedical") || k.includes("diploma")) return "Diploma";
    if (
        k.includes("md_ms") ||
        k.includes("mdms") ||
        k.includes("dm_mch") ||
        k.includes("dmmch") ||
        k.includes("msc") ||
        k.includes("m_sc")
    )
        return "Postgraduate";
    if (ct === PROGRAM_COLLEGE_TYPES.NURSING && k.startsWith("nursing_")) return "Program";
    return "Program";
};

const formatOfferedYearsLine = (p) => {
    const sc0 = p.statCards?.[0];
    if (sc0?.title && sc0?.sub) return `${sc0.title} · ${sc0.sub}`;
    if (sc0?.title) return String(sc0.title);
    if (p.programYear) return String(p.programYear);
    return "";
};

const extractOfferedHighlights = (p) => {
    const seen = new Set();
    const out = [];
    for (const phase of p.curriculumPhases || []) {
        for (const it of phase.items || []) {
            const s = String(it || "").trim();
            if (!s) continue;
            const low = s.toLowerCase();
            if (seen.has(low)) continue;
            seen.add(low);
            out.push(s);
            if (out.length >= 4) return out;
        }
    }
    return out;
};

/**
 * Map normalized CMS program rows to {@link ProgramsOffered} `programs` prop shape.
 * @param {string} routeBase — e.g. `/medical-program-academics` (no trailing slash)
 */
export const mapProgramsToOfferedProps = (programs, routeBase) => {
    const base = String(routeBase || "").replace(/\/$/, "");
    return programs.map((p) => {
        const desc = String(p.introDesc || p.description || p.tagline || "").trim();
        const tag = String(p.listingTag || "").trim() || inferListingTagFromProgramType(p.programType, p.collegeType);
        return {
            id: p.id,
            tag,
            title: p.programName || p.introTitle || "Program",
            years: formatOfferedYearsLine(p),
            description: desc,
            highlights: extractOfferedHighlights(p),
            path: `${base}/${p.slug}`,
            programType: p.programType || undefined,
        };
    });
};

const normalizeResearchItem = (raw) => {
    const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : raw;
    const title = pickFirst(raw, ["title"], "") || pickFirst(data, ["heroTitleBottom"], "");
    const id = String(pickFirst(raw, ["id", "_id"], ""));
    return {
        id,
        title,
        heroTitleTop: pickFirst(data, ["heroTitleTop"], ""),
        heroTitleBottom: pickFirst(data, ["heroTitleBottom"], ""),
        heroImageUrl: resolveCmsAbsoluteUrl(pickFirst(data, ["heroImageUrl", "heroImage", "heroBgImage"], "")),
        heroDescription: pickFirst(data, ["heroDescription"], ""),
        visionText: pickFirst(data, ["visionText"], ""),
        missionText: pickFirst(data, ["missionText"], ""),
        directorMessage: pickFirst(data, ["directorMessage"], ""),
        directorName: pickFirst(data, ["directorName"], ""),
        directorTitle: pickFirst(data, ["directorTitle"], ""),
        priorities: normalizeObjectList(data?.priorities),
        governance: normalizeObjectList(data?.governance),
        policies: normalizeObjectList(data?.policies),
        projects: normalizeObjectList(data?.projects),
        publicationStats: normalizeObjectList(data?.publicationStats),
        recentPublications: normalizeObjectList(data?.recentPublications),
        publicationsFooterDescription: pickFirst(data, ["publicationsFooterDescription"], ""),
        grantStats: normalizeObjectList(data?.grantStats),
        extramuralFunding: normalizeObjectList(data?.extramuralFunding),
        internalSchemes: normalizeObjectList(data?.internalSchemes),
        studentPrograms: normalizeObjectList(data?.studentPrograms),
        forumTitle: pickFirst(data, ["forumTitle"], ""),
        forumDesc: pickFirst(data, ["forumDesc"], ""),
        forumStats: normalizeObjectList(data?.forumStats),
        conferenceEvents: normalizeObjectList(data?.conferenceEvents),
        conferenceHighlight: data?.conferenceHighlight && typeof data.conferenceHighlight === "object" ? data.conferenceHighlight : {},
        collaborationStats: normalizeObjectList(data?.collaborationStats),
        nationalCollabs: normalizeObjectList(data?.nationalCollabs),
        internationalCollabs: normalizeObjectList(data?.internationalCollabs),
        patentStats: normalizeObjectList(data?.patentStats),
        patents: normalizeObjectList(data?.patents),
        innovations: normalizeObjectList(data?.innovations),
        incubationDesc: pickFirst(data, ["incubationDesc"], ""),
        resources: normalizeObjectList(data?.resources),
        resourcesFooterTitle: pickFirst(data, ["resourcesFooterTitle"], ""),
        resourcesFooterDesc: pickFirst(data, ["resourcesFooterDesc"], ""),
        contactPhone: pickFirst(data, ["contactPhone"], ""),
        contactEmail: pickFirst(data, ["contactEmail"], ""),
        contactLocation: pickFirst(data, ["contactLocation"], ""),
        contactHours: pickFirst(data, ["contactHours"], ""),
        helpdeskTitle: pickFirst(data, ["helpdeskTitle"], ""),
        helpdeskDesc: pickFirst(data, ["helpdeskDesc"], ""),
        feedbackTitle: pickFirst(data, ["feedbackTitle"], ""),
        feedbackDesc: pickFirst(data, ["feedbackDesc"], ""),
        rdCellTitle: pickFirst(data, ["rdCellTitle"], ""),
        rdCellDesc: pickFirst(data, ["rdCellDesc"], ""),
        raw,
    };
};

const isMeaningfulResearch = (item) =>
    Boolean(
        item?.id &&
        (
            hasText(item?.title) ||
            hasText(item?.heroTitleBottom) ||
            hasText(item?.heroDescription) ||
            hasText(item?.visionText) ||
            hasText(item?.missionText) ||
            hasNonEmptyList(item?.priorities) ||
            hasNonEmptyList(item?.projects)
        )
    );

const inferResearchTheme = (item) => {
    const text = `${item?.title || ""} ${item?.heroTitleBottom || ""}`.toLowerCase();
    if (text.includes("nursing")) return "nursing";
    if (text.includes("allied") || text.includes("paramedical") || text.includes("health science")) return "allied";
    if (text.includes("medical")) return "medical";
    return "unknown";
};

export const getResearchList = async () => {
    const payload = await getJson(CONTENT_ROOT, { type: "RESEARCH" });
    return extractList(payload)
        .filter((item) => String(item?.contentType || "").toUpperCase() === "RESEARCH")
        .map(normalizeResearchItem)
        .filter(isMeaningfulResearch);
};

export const getResearchByTheme = async (theme) => {
    const list = await getResearchList();
    const normalizedTheme = String(theme || "").toLowerCase();
    const themed = list.find((item) => inferResearchTheme(item) === normalizedTheme);
    return themed || list[0] || null;
};

/** Hospital listing CMS types (General College, Super Specialty, Cancer Care). */
export const HOSPITAL_CMS_TYPES = {
    GCH: "GCH",
    SSH: "SSH",
    CCH: "CCH",
};

const pickLatestCmsRow = (rows) => {
    if (!Array.isArray(rows) || rows.length === 0) return null;
    return rows.reduce((best, cur) => {
        const tb = new Date(best?.updatedAt || best?.createdAt || 0).getTime();
        const tc = new Date(cur?.updatedAt || cur?.createdAt || 0).getTime();
        return tc >= tb ? cur : best;
    });
};

/** Listing card defaults on `OfficesPage` (static); profile detail merges CMS `OFFICE` rows per slug. */
const getOfficeProfileCmsContentType = () =>
    String(
        import.meta.env.VITE_OFFICE_PROFILE_CONTENT_TYPE ||
            import.meta.env.VITE_ADMINISTRATIVE_OFFICES_CONTENT_TYPE ||
            "OFFICE"
    )
        .trim()
        .toUpperCase() || "OFFICE";

const officeContentDataMatchesSlug = (data, slug) => {
    if (!data || typeof data !== "object") return false;
    const s = String(slug || "").trim();
    const direct = String(data.id || data.slug || data.officeSlug || "")
        .trim()
        .replace(/^\/+/, "")
        .replace(/\/+$/, "");
    if (direct && direct === s) return true;
    const last = direct.includes("/") ? direct.split("/").filter(Boolean).slice(-1)[0] : "";
    if (last && last === s) return true;
    if (Array.isArray(data.officeProfiles))
        return data.officeProfiles.some((p) => officeContentDataMatchesSlug(p, s));
    return false;
};

const extractOfficeProfileRowForSlug = (data, slug) => {
    if (!data || typeof data !== "object") return null;
    const s = String(slug || "").trim();
    const direct = String(data.id || data.slug || data.officeSlug || "")
        .trim()
        .replace(/^\/+/, "")
        .replace(/\/+$/, "");
    if (direct === s || (direct.includes("/") && direct.split("/").filter(Boolean).slice(-1)[0] === s)) {
        return data;
    }
    if (Array.isArray(data.officeProfiles)) {
        const found = data.officeProfiles.find((p) => {
            const id = String(p?.id || p?.slug || p?.officeSlug || "").trim();
            if (id === s) return true;
            return id.includes("/") && id.split("/").filter(Boolean).slice(-1)[0] === s;
        });
        if (found) return found;
    }
    return null;
};

const inferAdministrativeOfficeSlug = (raw) => {
    const data = raw && typeof raw === "object" ? raw : {};
    const candidates = [
        pickFirst(data, ["officeSlug", "slug", "id", "officeHeadType"], ""),
        pickFirst(data, ["pageTitle", "title", "name", "role"], ""),
    ]
        .map((value) => String(value || "").trim())
        .filter(Boolean);

    for (const value of candidates) {
        const normalized = slugify(value.replace(/\boffice\b/gi, "").trim());
        if (!normalized) continue;
        if (normalized === "principal") return "principal";
        if (normalized === "hr" || normalized.includes("human-resources")) return "hr";
        if (
            normalized === "administration" ||
            normalized.includes("administrative") ||
            normalized.includes("chief-administrative")
        ) {
            return "administration";
        }
        if (normalized.includes("academic-affairs") || normalized.includes("dean-academic-affairs")) {
            return "academic-affairs";
        }
        if (
            normalized === "accounts" ||
            normalized.includes("finance") ||
            normalized.includes("accounts-and-finance") ||
            normalized.includes("chief-finance")
        ) {
            return "accounts";
        }
        if (normalized === "legal" || normalized.includes("compliance") || normalized.includes("legal-and-compliance")) {
            return "legal";
        }
    }
    return "";
};

const ADMINISTRATIVE_OFFICE_CARD_ICONS = {
    principal: "https://c.animaapp.com/mno7fr6ssmAK3X/img/container-8.svg",
    hr: "https://c.animaapp.com/mno7fr6ssmAK3X/img/container.svg",
    administration: "https://c.animaapp.com/mno7fr6ssmAK3X/img/container-5.svg",
    "academic-affairs": "https://c.animaapp.com/mno7fr6ssmAK3X/img/container-9.svg",
    accounts: "https://c.animaapp.com/mno7fr6ssmAK3X/img/container-2.svg",
    legal: "https://c.animaapp.com/mno7fr6ssmAK3X/img/container-1.svg",
    default: "https://c.animaapp.com/mno7fr6ssmAK3X/img/container-8.svg",
};

const ADMINISTRATIVE_OFFICES_ORDER = [
    "principal",
    "hr",
    "administration",
    "academic-affairs",
    "accounts",
    "legal",
];

const mergeOfficeProfileFromCms = (slug, cmsRow) => {
    const base = officeProfilesBySlug[slug];
    if (!base) return null;
    const r = cmsRow && typeof cmsRow === "object" ? cmsRow : {};
    const supportItems = [0, 1, 2].map((i) => {
        const b = base.supportItems[i];
        const s = Array.isArray(r.supportItems) ? r.supportItems[i] : {};
        const iconRaw = pickFirst(s || {}, ["iconUrl", "icon"], "");
        return {
            icon: hasText(iconRaw) ? resolveCmsAbsoluteUrl(iconRaw) : b.icon,
            title: hasText(s?.title) ? String(s.title).trim() : b.title,
            desc: hasText(s?.desc)
                ? String(s.desc).trim()
                : hasText(s?.description)
                  ? String(s.description).trim()
                  : b.desc,
        };
    });
    return {
        pageTitle: hasText(r.pageTitle) ? String(r.pageTitle).trim() : base.pageTitle,
        supportSectionTitle: hasText(r.supportSectionTitle)
            ? String(r.supportSectionTitle).trim()
            : base.supportSectionTitle,
        name:
            r && typeof r === "object" && Object.prototype.hasOwnProperty.call(r, "name")
                ? String(r.name ?? "").trim()
                : base.name,
        role: hasText(r.role) ? String(r.role).trim() : base.role,
        bio: hasText(r.bio) ? String(r.bio).trim() : base.bio,
        image: hasText(pickFirst(r, ["imageUrl", "image"], ""))
            ? resolveCmsAbsoluteUrl(pickFirst(r, ["imageUrl", "image"], ""))
            : base.image,
        phoneTel: hasText(r.phoneTel) ? String(r.phoneTel).trim() : base.phoneTel,
        phoneDisplay: hasText(r.phoneDisplay) ? String(r.phoneDisplay).trim() : base.phoneDisplay,
        email: hasText(r.email) ? String(r.email).trim() : base.email,
        separator: hasText(pickFirst(r, ["separatorUrl", "separator"], ""))
            ? resolveCmsAbsoluteUrl(pickFirst(r, ["separatorUrl", "separator"], ""))
            : base.separator,
        phoneIcon: hasText(pickFirst(r, ["phoneIconUrl", "phoneIcon"], ""))
            ? resolveCmsAbsoluteUrl(pickFirst(r, ["phoneIconUrl", "phoneIcon"], ""))
            : base.phoneIcon,
        emailIcon: hasText(pickFirst(r, ["emailIconUrl", "emailIcon"], ""))
            ? resolveCmsAbsoluteUrl(pickFirst(r, ["emailIconUrl", "emailIcon"], ""))
            : base.emailIcon,
        supportItems,
    };
};

const normalizeAdministrativeOfficeCard = (raw) => {
    const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : {};
    const officeSlug = inferAdministrativeOfficeSlug({
        ...data,
        title: pickFirst(raw, ["title"], "") || pickFirst(data, ["title"], ""),
    });
    const title = pickFirst(data, ["pageTitle", "title"], "") || pickFirst(raw, ["title"], "");
    const leadName =
        data && Object.prototype.hasOwnProperty.call(data, "name") ? String(data.name ?? "").trim() : "";
    const description = String(pickFirst(data, ["bio", "description", "desc"], "") || "").trim();
    if (!hasText(title) && !hasText(description) && !hasText(leadName)) return null;
    const icon = ADMINISTRATIVE_OFFICE_CARD_ICONS[officeSlug] || ADMINISTRATIVE_OFFICE_CARD_ICONS.default;
    return {
        id: String(pickFirst(raw, ["id", "_id"], "")).trim(),
        title: String(title || "").trim(),
        leadName,
        description,
        icon,
    };
};

const sortAdministrativeOffices = (items) => {
    const getOrder = (item) => {
        const slug = inferAdministrativeOfficeSlug({ title: item?.title || "", name: item?.leadName || "" });
        const idx = ADMINISTRATIVE_OFFICES_ORDER.indexOf(slug);
        return idx === -1 ? Number.MAX_SAFE_INTEGER : idx;
    };
    return [...items].sort((a, b) => getOrder(a) - getOrder(b));
};

export const getAdministrativeOfficeList = async () => {
    const ct = getOfficeProfileCmsContentType();
    const payload = await getJson(CONTENT_ROOT, { type: ct });
    const rows = extractList(payload)
        .filter((item) => {
            const itemCt = String(item?.contentType || item?.type || "").toUpperCase();
            return !itemCt || itemCt === ct;
        })
        .filter(isApprovedDepartmentRow);
    return sortAdministrativeOffices(rows.map(normalizeAdministrativeOfficeCard).filter(Boolean));
};

/**
 * Latest approved CMS row for one administrative office slug (`GET /content?type=OFFICE` by default).
 * Each row may be a single-office `contentData` (id/slug/officeSlug) or a bundle with `officeProfiles[]`.
 */
export const getOfficeProfileCmsForSlug = async (slug) => {
    const s = String(slug || "").trim();
    if (!ADMINISTRATIVE_OFFICES_ORDER.includes(s)) return null;
    const ct = getOfficeProfileCmsContentType();
    let payload;
    try {
        payload = await getJson(CONTENT_ROOT, { type: ct });
    } catch {
        return null;
    }
    const rows = extractList(payload).filter((item) => {
        const itemCt = String(item?.contentType || item?.type || "").toUpperCase();
        return !itemCt || itemCt === ct;
    });
    const approved = rows.filter(isApprovedDepartmentRow);
    const matching = approved.filter((raw) => {
        const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : {};
        return officeContentDataMatchesSlug(data, s);
    });
    const latest = pickLatestCmsRow(matching);
    if (!latest) return null;
    const data = latest?.contentData && typeof latest.contentData === "object" ? latest.contentData : {};
    const cmsRow = extractOfficeProfileRowForSlug(data, s);
    const merged = mergeOfficeProfileFromCms(s, cmsRow);
    return merged ? { id: s, ...merged } : null;
};

const normalizeOfficeProfileFromCmsRow = (raw) => {
    const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : {};
    const slug = inferAdministrativeOfficeSlug({
        ...data,
        title: pickFirst(raw, ["title"], "") || pickFirst(data, ["title"], ""),
    });
    const legacyBase = slug ? officeProfilesBySlug[slug] : null;
    const fallbackSupportItems =
        legacyBase?.supportItems ||
        [0, 1, 2].map(() => ({ icon: "", title: "", desc: "" }));
    const supportItems = [0, 1, 2]
        .map((i) => {
            const s = Array.isArray(data.supportItems) ? data.supportItems[i] : null;
            const b = fallbackSupportItems[i] || { icon: "", title: "", desc: "" };
            const iconRaw = pickFirst(s || {}, ["iconUrl", "icon"], "");
            return {
                icon: hasText(iconRaw) ? resolveCmsAbsoluteUrl(iconRaw) : b.icon,
                title: hasText(s?.title) ? String(s.title).trim() : b.title,
                desc: hasText(s?.desc)
                    ? String(s.desc).trim()
                    : hasText(s?.description)
                      ? String(s.description).trim()
                      : b.desc,
            };
        })
        .filter((item) => hasText(item.title) || hasText(item.desc) || hasText(item.icon));

    return {
        id: String(pickFirst(raw, ["id", "_id"], "")).trim(),
        pageTitle: String(pickFirst(data, ["pageTitle", "title"], "") || pickFirst(raw, ["title"], "")).trim(),
        supportSectionTitle: String(pickFirst(data, ["supportSectionTitle"], "") || legacyBase?.supportSectionTitle || "").trim(),
        name:
            data && Object.prototype.hasOwnProperty.call(data, "name")
                ? String(data.name ?? "").trim()
                : String(legacyBase?.name ?? "").trim(),
        role: String(pickFirst(data, ["role"], "") || legacyBase?.role || "").trim(),
        bio: String(pickFirst(data, ["bio", "description"], "") || legacyBase?.bio || "").trim(),
        image: resolveCmsAbsoluteUrl(pickFirst(data, ["imageUrl", "image"], "") || legacyBase?.image || ""),
        phoneTel: String(pickFirst(data, ["phoneTel"], "") || legacyBase?.phoneTel || "").trim(),
        phoneDisplay: String(pickFirst(data, ["phoneDisplay"], "") || legacyBase?.phoneDisplay || "").trim(),
        email: String(pickFirst(data, ["email"], "") || legacyBase?.email || "").trim(),
        separator: resolveCmsAbsoluteUrl(pickFirst(data, ["separatorUrl", "separator"], "") || legacyBase?.separator || ""),
        phoneIcon: resolveCmsAbsoluteUrl(pickFirst(data, ["phoneIconUrl", "phoneIcon"], "") || legacyBase?.phoneIcon || ""),
        emailIcon: resolveCmsAbsoluteUrl(pickFirst(data, ["emailIconUrl", "emailIcon"], "") || legacyBase?.emailIcon || ""),
        supportItems,
    };
};

export const getOfficeProfileByRouteParam = async (param) => {
    const p = String(param ?? "").trim();
    if (!p) return null;
    const ct = getOfficeProfileCmsContentType();

    if (isCmsContentUuid(p)) {
        const payload = await getJson(`${CONTENT_ROOT}/${p}`);
        const item = extractItem(payload);
        if (!item) return null;
        const itemCt = String(item?.contentType || item?.type || "").toUpperCase();
        if (itemCt && itemCt !== ct) return null;
        if (!isApprovedDepartmentRow(item)) return null;
        return normalizeOfficeProfileFromCmsRow(item);
    }

    const payload = await getJson(CONTENT_ROOT, { type: ct });
    const rows = extractList(payload)
        .filter((item) => {
            const itemCt = String(item?.contentType || item?.type || "").toUpperCase();
            return !itemCt || itemCt === ct;
        })
        .filter(isApprovedDepartmentRow);

    const match = rows.find((raw) => {
        const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : {};
        return officeContentDataMatchesSlug(data, p) || String(raw?.id || "").trim() === p;
    });
    return match ? normalizeOfficeProfileFromCmsRow(match) : null;
};

const normalizeStatCard = (raw) => {
    if (!raw || typeof raw !== "object") return null;
    const value = pickFirst(raw, ["value", "val", "num", "stat", "count"], "");
    const label = pickFirst(raw, ["label", "title", "name"], "");
    if (!hasText(String(value)) && !hasText(String(label))) return null;
    return { value: String(value || "").trim(), label: String(label || "").trim() };
};

const normalizeTitleDescItem = (raw) => {
    if (!raw || typeof raw !== "object") return null;
    const title = pickFirst(raw, ["title", "name", "heading", "label"], "");
    const desc = pickFirst(raw, ["desc", "description", "detail", "text"], "");
    if (!hasText(title) && !hasText(desc)) return null;
    return { title: String(title || "").trim(), desc: String(desc || "").trim() };
};

const normalizeSpecialtyItem = (raw) => {
    if (!raw || typeof raw !== "object") return null;
    const title = pickFirst(raw, ["title", "name"], "");
    const subTitle = pickFirst(raw, ["subTitle", "subtitle"], "");
    const description = pickFirst(raw, ["description", "desc", "detail"], "");
    if (!hasText(title) && !hasText(description) && !hasText(subTitle)) return null;
    return {
        title: String(title || "").trim(),
        subTitle: String(subTitle || "").trim(),
        description: String(description || "").trim(),
        link: pickFirst(raw, ["link", "url"], "#") || "#",
    };
};

const normalizeServiceItem = (raw) => {
    if (!raw || typeof raw !== "object") return null;
    const title = pickFirst(raw, ["title", "name", "heading"], "");
    const desc = pickFirst(raw, ["description", "desc", "detail", "text"], "");
    if (!hasText(title) && !hasText(desc)) return null;
    return { title: String(title || "").trim(), desc: String(desc || "").trim() };
};

const normalizeInfraItem = (raw) => {
    if (!raw || typeof raw !== "object") return null;
    const label = pickFirst(raw, ["label", "title", "name", "heading"], "");
    const imageUrl = resolveCmsAbsoluteUrl(pickFirst(raw, ["imageUrl", "image", "img"], ""));
    if (!hasText(label) && !hasText(imageUrl)) return null;
    return { title: String(label || "").trim(), imageUrl: String(imageUrl || "").trim() };
};

export const normalizeHospitalCmsRow = (raw) => {
    const data = raw?.contentData && typeof raw.contentData === "object" ? raw.contentData : {};
    const merged = { ...data };
    const statCards = normalizeObjectList(merged.statCards)
        .map(normalizeStatCard)
        .filter(Boolean);
    const specialtyItems = normalizeObjectList(
        merged.specialtiesItems || merged.specialtyCards || merged.specialties
    )
        .map((row) => {
            const s = normalizeSpecialtyItem(row);
            if (s) return s;
            const t = normalizeTitleDescItem(row);
            if (t && (hasText(t.title) || hasText(t.desc))) {
                return {
                    title: t.title,
                    subTitle: "",
                    description: t.desc,
                    link: "#",
                };
            }
            return null;
        })
        .filter(Boolean);
    const clinicalServices = normalizeObjectList(merged.servicesItems || merged.clinicalServices)
        .map((row) => normalizeServiceItem(row) || normalizeTitleDescItem(row))
        .filter((row) => row && (hasText(row.title) || hasText(row.desc)));
    const infrastructureItems = normalizeObjectList(merged.infrastructureItems || merged.infrastructure)
        .map(normalizeInfraItem)
        .filter(Boolean);
    const qualityItems = normalizeObjectList(
        merged.qualityItems || merged.qualityHighlights || merged.qualityBadgeItems
    )
        .map(normalizeTitleDescItem)
        .filter(Boolean);
    const cancerSpecialties = normalizeObjectList(merged.cancerSpecialties)
        .map(normalizeTitleDescItem)
        .filter(Boolean);
    const cancerDiagnostics = normalizeObjectList(merged.cancerDiagnostics)
        .map(normalizeTitleDescItem)
        .filter(Boolean);
    const cancerInfrastructure = normalizeObjectList(merged.cancerInfrastructure)
        .map(normalizeInfraItem)
        .filter(Boolean);

    let heroTitleRegular = String(pickFirst(merged, ["heroTitleRegular"], "") || "").trim();
    let heroTitleBold = String(pickFirst(merged, ["heroTitleBold"], "") || "").trim();
    /** Prefer in-content hero fields; then contentData title; then list row title (e.g. SSH "Super Specialty Hospital"). */
    const heroTitleOne = String(
        pickFirst(merged, ["heroTitle", "heroHeading", "title", "pageTitle"], "") ||
            pickFirst(raw, ["title"], "") ||
            ""
    ).trim();
    if (!hasText(heroTitleRegular) && !hasText(heroTitleBold) && hasText(heroTitleOne)) {
        heroTitleBold = heroTitleOne;
    }

    const heroDescriptionRaw = pickFirst(merged, ["heroDescription"], "");
    const heroDescriptionFallback = pickFirst(merged, ["description", "subtitle", "tagline"], "");
    const heroDescription = hasText(heroDescriptionRaw)
        ? heroDescriptionRaw
        : heroDescriptionFallback;

    const headerPayload =
        merged.header && typeof merged.header === "object" ? merged.header : null;

    return {
        id: String(pickFirst(raw, ["id", "_id"], "") || ""),
        header: headerPayload,
        heroTitleRegular,
        heroTitleBold,
        heroDescription,
        heroImageUrl: resolveCmsAbsoluteUrl(pickFirst(merged, ["heroImageUrl", "heroImage"], "")),
        aboutTitle: pickFirst(merged, ["aboutTitle"], ""),
        aboutBody: pickFirst(merged, ["aboutBody", "about"], ""),
        aboutImageUrl: resolveCmsAbsoluteUrl(pickFirst(merged, ["aboutImageUrl", "aboutImage"], "")),
        statCards,
        contactPhone: pickFirst(merged, ["contactPhone"], ""),
        contactEmail: pickFirst(merged, ["contactEmail"], ""),
        contactLocation: pickFirst(merged, ["contactLocation"], ""),
        contactHours: pickFirst(merged, ["contactHours"], ""),
        specialtyItems,
        clinicalServices,
        infrastructureItems,
        qualityItems,
        cancerSpecialtiesTitle: pickFirst(merged, ["cancerSpecialtiesTitle"], ""),
        cancerDiagnosticsTitle: pickFirst(merged, ["cancerDiagnosticsTitle"], ""),
        cancerTreatmentTitle: pickFirst(merged, ["cancerTreatmentTitle"], ""),
        cancerSpecialties,
        cancerDiagnostics,
        cancerInfrastructure,
        specialtiesTitle: pickFirst(
            merged,
            ["specialtiesTitle", "specialtySectionTitle", "specialtiesSectionTitle"],
            ""
        ),
        clinicalServicesTitle: pickFirst(
            merged,
            ["servicesTitle", "clinicalServicesTitle", "servicesSectionTitle"],
            ""
        ),
        infrastructureTitle: pickFirst(
            merged,
            ["infrastructureTitle", "infrastructureSectionTitle"],
            ""
        ),
        qualityTitle: pickFirst(merged, ["qualityTitle", "qualitySectionTitle", "qualityAndSafetyTitle"], ""),
        raw,
    };
};

/**
 * Fetches the latest hospital page row for the given CMS type (GCH / SSH / CCH).
 */
export const getHospitalPageContent = async (cmsType) => {
    try {
        const payload = await getJson(CONTENT_ROOT, { type: cmsType });
        const list = extractList(payload);
        const upper = String(cmsType || "").toUpperCase();
        const filtered = list.filter((item) => {
            const ct = String(item?.contentType || "").toUpperCase();
            return !ct || ct === upper;
        });
        const row = pickLatestCmsRow(filtered.length ? filtered : list);
        if (!row) return null;
        return normalizeHospitalCmsRow(row);
    } catch {
        return null;
    }
};

const getCareerCmsContentType = () =>
    String(import.meta.env.VITE_CAREER_CONTENT_TYPE || "CAREER").trim().toUpperCase() || "CAREER";

function padCareersArray(arr, len, fillFn) {
    const a = Array.isArray(arr) ? [...arr] : [];
    while (a.length < len) {
        a.push(fillFn(a.length));
    }
    return a.slice(0, len);
}

/**
 * Merge CMS `contentData` with defaults; rewrite asset URLs for public origin.
 * @param {object} [raw]
 * @returns {typeof DEFAULT_CAREERS_PAGE_DATA}
 */
export function normalizeCareersPageContentData(raw) {
    const d = raw && typeof raw === "object" ? raw : {};
    const def = DEFAULT_CAREERS_PAGE_DATA;
    const pickStr = (key) => {
        const v = d[key];
        if (typeof v === "string" && v.trim()) return v;
        return def[key];
    };

    const stats = padCareersArray(d.stats, 4, (i) => def.stats[i] || { value: "", label: "" }).map((s, i) => ({
        value: String(s?.value ?? def.stats[i]?.value ?? "").trim(),
        label: String(s?.label ?? def.stats[i]?.label ?? "").trim(),
    }));

    const benefits = padCareersArray(d.benefits, 6, (i) => def.benefits[i] || { title: "", description: "" }).map(
        (b, i) => ({
            title: String(b?.title ?? def.benefits[i]?.title ?? "").trim(),
            description: String(b?.description ?? def.benefits[i]?.description ?? "").trim(),
        })
    );

    const jobs =
        Array.isArray(d.jobs) && d.jobs.length > 0
            ? d.jobs.map((j, idx) => ({
                  id: String(j?.id ?? idx + 1),
                  title: String(j?.title ?? "").trim(),
                  department: String(j?.department ?? "").trim(),
                  type: String(j?.type ?? "").trim(),
                  experience: String(j?.experience ?? "").trim(),
                  salary: String(j?.salary ?? "").trim(),
                  posted: String(j?.posted ?? "").trim(),
                  description: String(j?.description ?? "").trim(),
              }))
            : def.jobs;

    const applicationSteps = padCareersArray(
        d.applicationSteps,
        4,
        (i) => def.applicationSteps[i] || { title: "", description: "" }
    ).map((s, i) => ({
        title: String(s?.title ?? def.applicationSteps[i]?.title ?? "").trim(),
        description: String(s?.description ?? def.applicationSteps[i]?.description ?? "").trim(),
    }));

    const stories = padCareersArray(d.stories, 3, (i) => def.stories[i] || { name: "", role: "", image: "", text: "" }).map(
        (s, i) => ({
            name: String(s?.name ?? def.stories[i]?.name ?? "").trim(),
            role: String(s?.role ?? def.stories[i]?.role ?? "").trim(),
            image: resolveCmsAbsoluteUrl(String(s?.image ?? def.stories[i]?.image ?? "").trim() || def.stories[i]?.image),
            text: String(s?.text ?? def.stories[i]?.text ?? "").trim(),
        })
    );

    const heroTitleFromResponse = String(
        pickFirst(d, ["heroTitle", "title", "heroHeading", "pageTitle", "heroTitleBold"], "")
    ).trim();
    const heroTitle = heroTitleFromResponse || String(def.heroTitle || "").trim();

    return {
        documentTitle: pickStr("documentTitle"),
        heroBgImage: resolveCmsAbsoluteUrl(pickStr("heroBgImage")),
        heroTitle,
        heroIntro: pickStr("heroIntro"),
        stats,
        benefits,
        whyWorkHeading: pickStr("whyWorkHeading"),
        whyWorkImageOne: resolveCmsAbsoluteUrl(pickStr("whyWorkImageOne")),
        whyWorkImageTwo: resolveCmsAbsoluteUrl(pickStr("whyWorkImageTwo")),
        openingsHeading: pickStr("openingsHeading"),
        openingsSearchPlaceholder: pickStr("openingsSearchPlaceholder"),
        openingsBlurb: pickStr("openingsBlurb"),
        jobs,
        processHeading: pickStr("processHeading"),
        processSubtitle: pickStr("processSubtitle"),
        applicationSteps,
        facultyStoriesHeading: pickStr("facultyStoriesHeading"),
        stories,
    };
}

/**
 * Latest approved CAREER row from `GET /content?type=…` (same visibility rules as departments).
 * @returns {Promise<object|null>} normalized page data or null
 */
export const getCareersPageContent = async () => {
    try {
        const type = getCareerCmsContentType();
        const payload = await getJson(CONTENT_ROOT, { type });
        const list = extractList(payload);
        const filtered = list.filter((item) => {
            const ct = String(item?.contentType || item?.type || "").toUpperCase();
            return !ct || ct === type;
        });
        const approved = filtered.filter(isApprovedDepartmentRow);
        const row = pickLatestCmsRow(approved);
        if (!row) return null;
        const data = row?.contentData && typeof row.contentData === "object" ? row.contentData : {};
        return normalizeCareersPageContentData(data);
    } catch {
        return null;
    }
};

/**
 * CMS careers when approved; otherwise built-in defaults (for first paint + offline).
 */
export const fetchCareersPageDataForSite = async () => {
    try {
        const cms = await getCareersPageContent();
        return cms ?? normalizeCareersPageContentData(DEFAULT_CAREERS_PAGE_DATA);
    } catch {
        return normalizeCareersPageContentData(DEFAULT_CAREERS_PAGE_DATA);
    }
};

export const submitCareerApplication = async (payload) => {
    const data = payload && typeof payload === "object" ? payload : {};
    const form = new FormData();
    const appendText = (key, value) => {
        if (value === undefined || value === null) return;
        const text = String(value).trim();
        if (!text) return;
        form.append(key, text);
    };

    appendText("appliedRoleTitle", data.appliedRoleTitle);
    appendText("department", data.department);
    appendText("firstName", data.firstName);
    appendText("lastName", data.lastName);
    appendText("dateOfBirth", data.dateOfBirth);
    appendText("gender", data.gender);
    appendText("maritalStatus", data.maritalStatus);
    appendText("category", data.category);
    appendText("religion", data.religion);
    appendText("workingInAsram", data.workingInAsram);
    appendText("pendingCriminalCases", data.pendingCriminalCases);
    appendText("alumniAsram", data.alumniAsram);
    appendText("differentlyAbled", data.differentlyAbled);
    appendText("howKnowAsram", data.howKnowAsram);
    appendText("highestQualification", data.highestQualification);
    appendText("specialization", data.specialization);
    appendText("universityInstitution", data.universityInstitution);
    appendText("yearOfPassing", data.yearOfPassing);
    appendText("percentageCgpa", data.percentageCgpa);
    appendText("modeOfStudy", data.modeOfStudy);
    appendText("country", data.country);
    appendText("doctoralStatus", data.doctoralStatus);
    appendText("netSletSet", data.netSletSet);
    appendText("certifications", data.certifications);
    appendText("isFresher", data.isFresher);
    appendText("totalExperienceYears", data.totalExperienceYears);
    appendText("totalExperienceMonths", data.totalExperienceMonths);
    appendText("currentOrganization", data.currentOrganization);
    appendText("currentDesignation", data.currentDesignation);
    appendText("currentLocation", data.currentLocation);
    appendText("currentGrossSalaryPA", data.currentGrossSalaryPA);
    appendText("expectedSalaryPA", data.expectedSalaryPA);
    appendText("noticePeriodDays", data.noticePeriodDays);
    appendText("applicantEmail", data.applicantEmail);
    appendText("applicantPhone", data.applicantPhone);
    form.append("declarationAccepted", data.declarationAccepted ? "true" : "false");
    form.append("pastExperiences", JSON.stringify(Array.isArray(data.pastExperiences) ? data.pastExperiences : []));

    if (data.resume) form.append("resume", data.resume);
    if (data.passportPhoto) form.append("passportPhoto", data.passportPhoto);
    if (data.idProof) form.append("idProof", data.idProof);
    if (data.signature) form.append("signature", data.signature);

    const base = getContentApiBaseUrl();
    const url = `${base}/careers/apply`;
    const response = await fetch(url, {
        method: "POST",
        body: form,
    });

    let json = null;
    try {
        json = await response.json();
    } catch {
        json = null;
    }

    if (!response.ok) {
        throw new Error(json?.message || `Application submission failed (${response.status})`);
    }
    return json;
};

export const submitWorkshopRegistration = async (payload) => {
    const data = payload && typeof payload === "object" ? payload : {};
    const base = getContentApiBaseUrl();
    const url = `${base}/workshops/register`;
    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            fullName: data.fullName || "",
            email: data.email || "",
            phone: data.phone || "",
            institution: data.institution || "",
            designation: data.designation || "",
            workshopTitle: data.workshopTitle || "",
            amount: data.amount || 0,
            paymentProvider: data.paymentProvider || "",
            paymentId: data.paymentId || "",
            paymentOrderId: data.paymentOrderId || "",
            paymentSignature: data.paymentSignature || "",
            paymentStatus: data.paymentStatus || "",
        }),
    });

    let json = null;
    try {
        json = await response.json();
    } catch {
        json = null;
    }

    if (!response.ok) {
        throw new Error(json?.message || `Workshop registration failed (${response.status})`);
    }
    return json;
};

export const submitPublicContact = async ({ fullName, email, phone, subject, message }) => {
    const body = {
        fullName: String(fullName ?? "").trim(),
        email: String(email ?? "").trim(),
        subject: String(subject ?? "").trim(),
        message: String(message ?? "").trim(),
    };
    const trimmedPhone = String(phone ?? "").trim();
    if (trimmedPhone) body.phone = trimmedPhone;

    const response = await fetch(`${toUrl("/public/contact")}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(body),
    });

    let payload = null;
    try {
        payload = await response.json();
    } catch {
        payload = null;
    }

    if (!response.ok || (payload && payload.success === false)) {
        const serverMessage =
            (payload && typeof payload.message === "string" && payload.message.trim()) ||
            `Request failed (${response.status})`;
        throw new Error(serverMessage);
    }
    return payload || { success: true };
};
