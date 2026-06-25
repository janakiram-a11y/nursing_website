import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToReset = () => {
    const { pathname, hash } = useLocation();

    // Handle route changes
    useEffect(() => {
        // Cancel any ongoing Text-to-Speech when the route changes
        if ('speechSynthesis' in window) {
            window.speechSynthesis.pause();
            window.speechSynthesis.resume();
            window.speechSynthesis.cancel();
        }

        if (hash) {
            const element = document.getElementById(hash.substring(1));
            // Slight delay to allow DOM to render
            setTimeout(() => {
                const el = document.getElementById(hash.substring(1));
                if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    window.scrollTo(0, 0);
                }
            }, 100);
        } else {
            window.scrollTo(0, 0);
        }
    }, [pathname, hash]);

    // Handle page refresh / unload
    useEffect(() => {
        const handleBeforeUnload = () => {
            if ('speechSynthesis' in window) {
                window.speechSynthesis.pause();
                window.speechSynthesis.resume();
                window.speechSynthesis.cancel();
            }
        };

        window.addEventListener("beforeunload", handleBeforeUnload);
        return () => window.removeEventListener("beforeunload", handleBeforeUnload);
    }, []);

    return null;
};

export default ScrollToReset;
