import React, { useEffect } from "react";
import { createPortal } from "react-dom";

const BRAND = "#223F7F";
const BRAND_DARK = "#1A3266";

const ApplicationSuccessModal = ({ open, applicationId, onClose }) => {
  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };

    document.addEventListener("keydown", onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;
  if (typeof document === "undefined") return null;

  const modal = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="application-success-title"
      className="asram-success-modal-backdrop"
      onClick={onClose}
    >
      <style>{`
        @keyframes asram-success-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes asram-success-pop {
          0% { opacity: 0; transform: translateY(16px) scale(0.96); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes asram-success-tick {
          0% { stroke-dashoffset: 48; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes asram-success-ring {
          0% { transform: scale(0.6); opacity: 0; }
          60% { transform: scale(1.05); opacity: 0.35; }
          100% { transform: scale(1.2); opacity: 0; }
        }
        .asram-success-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2147483000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
          background: radial-gradient(120% 120% at 50% 0%, rgba(34, 63, 127, 0.65) 0%, rgba(8, 17, 41, 0.78) 100%);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          animation: asram-success-fade 200ms ease-out both;
          overflow-y: auto;
        }
        .asram-success-modal-card {
          position: relative;
          width: 100%;
          max-width: 480px;
          border-radius: 20px;
          background: #ffffff;
          box-shadow: 0 30px 80px rgba(8, 17, 41, 0.35), 0 2px 8px rgba(8, 17, 41, 0.12);
          overflow: hidden;
          animation: asram-success-pop 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
          font-family: var(--font-family-body, "Montserrat", sans-serif);
        }
        .asram-success-banner {
          position: relative;
          height: 132px;
          background: linear-gradient(135deg, ${BRAND} 0%, #2d4f9e 60%, #3a63bf 100%);
          overflow: hidden;
        }
        .asram-success-banner::before,
        .asram-success-banner::after {
          content: "";
          position: absolute;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
        }
        .asram-success-banner::before {
          width: 160px;
          height: 160px;
          right: -40px;
          top: -60px;
        }
        .asram-success-banner::after {
          width: 90px;
          height: 90px;
          left: -20px;
          bottom: -30px;
        }
        .asram-success-close {
          position: absolute;
          top: 14px;
          right: 14px;
          height: 32px;
          width: 32px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.18);
          color: #ffffff;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: none;
          cursor: pointer;
          transition: background 160ms ease;
          z-index: 2;
        }
        .asram-success-close:hover {
          background: rgba(255, 255, 255, 0.32);
        }
        .asram-success-seal {
          position: absolute;
          left: 50%;
          top: 86px;
          transform: translateX(-50%);
          width: 92px;
          height: 92px;
          border-radius: 50%;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 16px 32px rgba(34, 63, 127, 0.32);
          z-index: 3;
        }
        .asram-success-seal-inner {
          position: relative;
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #15a36e;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .asram-success-seal-ring {
          position: absolute;
          inset: -8px;
          border-radius: 50%;
          border: 2px solid #15a36e;
          animation: asram-success-ring 1.4s ease-out 240ms both;
        }
        .asram-success-tick {
          stroke: #ffffff;
          stroke-width: 3.4;
          stroke-linecap: round;
          stroke-linejoin: round;
          fill: none;
          stroke-dasharray: 48;
          stroke-dashoffset: 48;
          animation: asram-success-tick 480ms ease-out 320ms forwards;
        }
        .asram-success-body {
          padding: 64px 28px 28px;
          text-align: center;
        }
        .asram-success-eyebrow {
          display: inline-block;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.16em;
          color: ${BRAND};
          background: rgba(34, 63, 127, 0.08);
          padding: 6px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
          text-transform: uppercase;
        }
        .asram-success-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: ${BRAND};
          margin: 0 0 10px;
          letter-spacing: -0.01em;
        }
        .asram-success-text {
          font-size: 0.9375rem;
          line-height: 1.6;
          color: #475467;
          margin: 0 0 8px;
        }
        .asram-success-text-sm {
          font-size: 0.8438rem;
          line-height: 1.6;
          color: #6b7280;
          margin: 0 0 20px;
        }
        .asram-success-ref {
          margin: 0 0 22px;
          padding: 14px 16px;
          border-radius: 12px;
          background: linear-gradient(135deg, #f4f7ff 0%, #eef2fb 100%);
          border: 1px solid rgba(34, 63, 127, 0.12);
          text-align: left;
        }
        .asram-success-ref-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: ${BRAND};
          margin-bottom: 4px;
        }
        .asram-success-ref-value {
          font-size: 0.8125rem;
          font-weight: 600;
          color: #0f172a;
          word-break: break-all;
          font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
        }
        .asram-success-actions {
          display: flex;
          gap: 10px;
        }
        .asram-success-btn {
          flex: 1;
          height: 46px;
          border-radius: 10px;
          font-size: 0.9375rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          transition: background 160ms ease, transform 120ms ease, box-shadow 160ms ease;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }
        .asram-success-btn-primary {
          background: ${BRAND};
          color: #ffffff;
          box-shadow: 0 8px 20px rgba(34, 63, 127, 0.28);
        }
        .asram-success-btn-primary:hover {
          background: ${BRAND_DARK};
        }
        .asram-success-btn-primary:active {
          transform: translateY(1px);
        }
        @media (max-width: 480px) {
          .asram-success-body { padding: 60px 20px 22px; }
          .asram-success-title { font-size: 1.3125rem; }
        }
      `}</style>

      <div
        className="asram-success-modal-card"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="asram-success-banner">
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="asram-success-close"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path
                d="M4 4l8 8M12 4l-8 8"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        <div className="asram-success-seal">
          <span className="asram-success-seal-ring" aria-hidden />
          <span className="asram-success-seal-inner">
            <svg width="36" height="36" viewBox="0 0 24 24" aria-hidden>
              <path className="asram-success-tick" d="M6 12.25l3.75 3.75L18 8" />
            </svg>
          </span>
        </div>

        <div className="asram-success-body">
          <span className="asram-success-eyebrow">ASRAM Careers</span>
          <h2 id="application-success-title" className="asram-success-title">
            Application received
          </h2>
          <p className="asram-success-text">
            Thank you for applying to ASRAM. Your application has been
            successfully received and forwarded to our HR team for review.
          </p>
          <p className="asram-success-text-sm">
            Our team will reach out to you on the contact details you provided
            once your profile has been evaluated.
          </p>

          {applicationId ? (
            <div className="asram-success-ref">
              <div className="asram-success-ref-label">Reference ID</div>
              <div className="asram-success-ref-value">{applicationId}</div>
            </div>
          ) : null}

          <div className="asram-success-actions">
            <button
              type="button"
              onClick={onClose}
              className="asram-success-btn asram-success-btn-primary"
            >
              OK
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return createPortal(modal, document.body);
};

export default ApplicationSuccessModal;
