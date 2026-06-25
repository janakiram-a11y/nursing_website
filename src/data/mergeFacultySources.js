import { resolveCmsAbsoluteUrl } from "@/config/contentApiBase";
import { FACULTY_PAGE_FALLBACK } from "./facultyPageFallback";

export { FACULTY_PAGE_FALLBACK };

const resolveFacultyMemberImages = (member) => ({
    ...member,
    image: member?.image ? resolveCmsAbsoluteUrl(member.image) : "",
});

const normFacultyField = (v) =>
    String(v || "")
        .toLowerCase()
        .replace(/\./g, "")
        .replace(/\s+/g, " ")
        .trim();

const facultyMemberScore = (member) =>
    String(member?.about || "").length +
    (member?.image ? 50 : 0) +
    (Array.isArray(member?.publications) ? member.publications.length : 0);

const facultyDedupeKey = (member) => {
    const email = normFacultyField(member?.email);
    if (email) return `email:${email}`;
    return `sig:${normFacultyField(member?.name)}|${normFacultyField(member?.role)}|${normFacultyField(member?.department)}`;
};

/**
 * Drop duplicate faculty rows (same person, different CMS ids).
 * Prefers the row with richer profile data (about, image, publications).
 */
export function dedupeFacultyMembers(list) {
    const byKey = new Map();
    for (const member of list || []) {
        if (!member) continue;
        const key = facultyDedupeKey(member);
        const existing = byKey.get(key);
        if (!existing || facultyMemberScore(member) > facultyMemberScore(existing)) {
            byKey.set(key, member);
        }
    }
    return Array.from(byKey.values());
}

/**
 * Merge CMS API faculty with static fallback when present.
 * API rows win on duplicate ids; then dedupe by email / name+role+department.
 */
export function mergeFacultySources(apiFaculty = []) {
    const byId = new Map();

    for (const member of FACULTY_PAGE_FALLBACK) {
        if (!member?.id) continue;
        byId.set(String(member.id), resolveFacultyMemberImages(member));
    }

    for (const member of apiFaculty || []) {
        if (!member?.id) continue;
        byId.set(String(member.id), member);
    }

    return dedupeFacultyMembers(Array.from(byId.values()));
}

/** Profile page fallback when GET /content/:id is unavailable for a known faculty id. */
export function getFacultyFallbackById(id) {
    if (!id) return null;
    const key = String(id);
    const match = FACULTY_PAGE_FALLBACK.find((member) => String(member.id) === key);
    return match ? resolveFacultyMemberImages(match) : null;
}
