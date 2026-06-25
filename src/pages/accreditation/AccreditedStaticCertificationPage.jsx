import React, { useLayoutEffect, useMemo } from "react";
import { useLocation, Navigate } from "react-router-dom";
import { useHero } from "@/context/HeroContext";

/**
 * Full-page viewer for accreditation assets (same pattern as NABL certification).
 * Routes map to files under `public/assets/accredited/`.
 */
const ROUTE_CONFIG = {
    "/iso-certification": {
        asset: "/assets/accredited/iso.avif",
        alt: "ISO certification",
        kind: "image",
        imageClassName:
            "mx-auto h-auto w-full max-w-[520px] md:max-w-[600px] object-contain object-top",
    },
    "/nabh-certification": {
        asset: "/assets/accredited/Nabh_Certificat-DuOVMqSS.avif",
        alt: "NABH certification",
        kind: "image",
    },
    "/mou-certification": {
        asset: "/assets/accredited/moupdf.pdf",
        alt: "Memoranda of Understanding",
        kind: "pdf",
    },
};

const DEFAULT_IMAGE_CLASS = "h-auto w-full max-w-full object-contain object-top";

const normalizePath = (pathname) => {
    if (!pathname) return "/";
    const p = pathname.split("?")[0];
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
};

const AccreditedStaticCertificationPage = () => {
    const { pathname } = useLocation();
    const { hideHero } = useHero();

    const config = useMemo(() => ROUTE_CONFIG[normalizePath(pathname)] ?? null, [pathname]);

    useLayoutEffect(() => {
        hideHero();
        return () => hideHero();
    }, [hideHero]);

    if (!config) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="w-full bg-white min-h-screen">
            <div className="mx-auto flex max-w-[1440px] flex-col justify-center px-4 py-8 sm:px-6 md:px-10 md:py-12 lg:px-[120px]">
                {config.kind === "pdf" ? (
                    <iframe
                        title={config.alt}
                        src={config.asset}
                        className="h-[min(85vh,1200px)] w-full rounded-sm border border-[#E5E7EB] bg-[#F9FAFB]"
                    />
                ) : (
                    <img
                        src={config.asset}
                        alt={config.alt}
                        className={config.imageClassName || DEFAULT_IMAGE_CLASS}
                        loading="eager"
                        decoding="async"
                    />
                )}
            </div>
        </div>
    );
};

export default AccreditedStaticCertificationPage;
