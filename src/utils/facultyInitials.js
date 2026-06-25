/** Short initials from a faculty display name (e.g. "Dr Vivekanand U" → "VU"). */
export const getFacultyInitials = (name = "") =>
    name
        .replace(/^Dr\.?\s*/i, "")
        .replace(/\./g, " ")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || "")
        .join("");
