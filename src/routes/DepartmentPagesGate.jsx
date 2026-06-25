import { Navigate } from "react-router-dom";
import { isDepartmentPagesDisabledHost } from "@/config/asramPreviewFeaturesHost";

/**
 * Renders children only when department routes are allowed for the current host;
 * otherwise redirects home (blocks direct URL access when the nav link is hidden).
 */
export default function DepartmentPagesGate({ children }) {
    if (typeof window !== "undefined" && isDepartmentPagesDisabledHost()) {
        return <Navigate to="/" replace />;
    }
    return children;
}
