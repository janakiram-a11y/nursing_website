const trim = (v) => (typeof v === "string" ? v.trim() : "");

/**
 * Base URL for ASRAM CMS Content API (no trailing slash).
 * Configure via `.env.development` / `.env.production` (see repo root).
 *
 * Precedence:
 * 1) VITE_CONTENT_API_BASE_URL — full base URL (recommended in .env.development)
 * 2) {VITE_API_PROTOCOL}://{VITE_API_IP}:{VITE_API_PORT}{VITE_API_CMS_PATH}
 * 3) {VITE_API_PROTOCOL}://{VITE_API_IP}:{VITE_API_PORT}{VITE_API_BASE_PATH}/asram-cms
 * If VITE_API_IP is unset: VITE_CMS_DEFAULT_ORIGIN + path (from VITE_API_CMS_PATH or /api/asram-cms)
 * If that is also unset: relative path only (same origin as the app — usually not what you want; set env).
 */
export function getContentApiBaseUrl() {
    const explicit = trim(import.meta.env.VITE_CONTENT_API_BASE_URL || "").replace(/\/$/, "");
    if (explicit) return explicit;

    let path = trim(import.meta.env.VITE_API_CMS_PATH || "");
    if (!path) {
        const basePath = trim(import.meta.env.VITE_API_BASE_PATH || "") || "/api";
        const normalizedBase = basePath.startsWith("/") ? basePath : `/${basePath}`;
        path = `${normalizedBase}/asram-cms`;
    }
    if (path && !path.startsWith("/")) path = `/${path}`;

    const protocol = trim(import.meta.env.VITE_API_PROTOCOL || "") || "http";
    const ip = trim(import.meta.env.VITE_API_IP || "");
    if (!ip) {
        const defaultOrigin = trim(import.meta.env.VITE_CMS_DEFAULT_ORIGIN || "").replace(/\/$/, "");
        if (defaultOrigin) return `${defaultOrigin}${path}`.replace(/\/$/, "");
        return path.replace(/\/$/, "") || path;
    }

    const port = trim(import.meta.env.VITE_API_PORT || "") || "8160";
    return `${protocol}://${ip}:${port}${path}`.replace(/\/$/, "");
}

const isCmsDocumentPath = (path) =>
    typeof path === "string" && (path.includes("/Documents/") || path.includes("CMS_Docs"));

const getUploadsPublicOrigin = () =>
    trim(import.meta.env.VITE_UPLOADS_PUBLIC_ORIGIN || "").replace(/\/$/, "");

const joinOriginPath = (origin, path) => `${origin}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Remove repeated `/<hostname>/` segments before `Documents/` (API / nginx sometimes double-prefix host).
 */
function stripDuplicateHostnamePathSegments(pathname, hostnameLower) {
    const host = String(hostnameLower || "").toLowerCase();
    if (!host || !pathname) return pathname;
    const seg = `/${host}/`;
    let p = pathname;
    let guard = 0;
    while (guard < 8 && p.toLowerCase().includes("/documents/")) {
        const pl = p.toLowerCase();
        if (!pl.startsWith(seg)) break;
        const rest = p.slice(seg.length);
        p = rest.startsWith("/") ? rest : `/${rest}`;
        guard += 1;
    }
    return p;
}

/**
 * Fix malformed absolute CMS file URLs (duplicate host in path).
 */
function sanitizeHttpsCmsFileUrl(absoluteUrl) {
    try {
        const u = new URL(absoluteUrl);
        const hostLower = u.hostname.toLowerCase();
        const pathLower = u.pathname.toLowerCase();
        if (!pathLower.includes("/documents/")) return absoluteUrl;
        const nextPath = stripDuplicateHostnamePathSegments(u.pathname, hostLower);
        if (nextPath === u.pathname) return absoluteUrl;
        return `${u.origin}${nextPath}${u.search}${u.hash}`;
    } catch {
        return absoluteUrl;
    }
}

/** Strip `host/` prefix from relative document paths before prefixing uploads origin. */
function stripDuplicateHostFromRelativeDocumentPath(relativePath, uploadsPublicOrigin) {
    if (!uploadsPublicOrigin || !relativePath || !isCmsDocumentPath(relativePath)) return relativePath;
    try {
        const originHost = new URL(uploadsPublicOrigin).hostname.toLowerCase();
        let p = String(relativePath).replace(/\\/g, "/").replace(/^\/+/, "");
        const prefix = `${originHost}/`;
        if (p.toLowerCase().startsWith(prefix)) {
            p = p.slice(prefix.length);
        }
        return p.startsWith("/") ? p : `/${p}`;
    } catch {
        return relativePath;
    }
}

/**
 * Rewrites CMS file URLs (e.g. /Documents/... from the API) to a public origin.
 *
 * Preferred:
 * - VITE_UPLOADS_PUBLIC_ORIGIN (e.g. https://asram.orfus.in)
 *
 * Fallback:
 * - legacy VITE_API_IP (+ optional VITE_API_FILE_PORT) host rewrite.
 */
export function resolveCmsAbsoluteUrl(url) {
    if (!url || typeof url !== "string") return url;
    const trimmed = url.trim();
    if (!trimmed) return url;
    // In-browser preview only — do not rewrite
    if (trimmed.startsWith("blob:")) return trimmed;

    const uploadsPublicOrigin = getUploadsPublicOrigin();

    // Relative paths (and paths that omit scheme but look like host segments + Documents/)
    if (!/^https?:\/\//i.test(trimmed)) {
        if (!isCmsDocumentPath(trimmed)) return trimmed;
        let pathForJoin = trimmed;
        if (uploadsPublicOrigin) {
            pathForJoin = stripDuplicateHostFromRelativeDocumentPath(trimmed, uploadsPublicOrigin);
            return joinOriginPath(uploadsPublicOrigin, pathForJoin);
        }
        return trimmed;
    }

    let working = sanitizeHttpsCmsFileUrl(trimmed);

    const ip = trim(import.meta.env.VITE_API_IP || "");
    try {
        const u = new URL(working);
        const p = u.pathname || "";
        if (!isCmsDocumentPath(p)) return working;
        if (uploadsPublicOrigin) return joinOriginPath(uploadsPublicOrigin, p);
        if (!ip) return working;
        u.hostname = ip;
        const filePort = trim(import.meta.env.VITE_API_FILE_PORT || "");
        if (filePort) u.port = filePort;
        else u.port = "";
        return u.toString();
    } catch {
        return working;
    }
}
