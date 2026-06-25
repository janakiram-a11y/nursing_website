import React, { useLayoutEffect, useMemo } from "react";
import { NavLink, useSearchParams } from "react-router-dom";
import { T } from "@/theme";
import { useHero } from "@/context/HeroContext";

const SIDEBAR = [
  { id: "about", label: "About IQAC" },
  { id: "internal", label: "Internal Quality Assurance Cell" },
  { id: "constitution", label: "Constitution" },
  { id: "minutes", label: "Meetings" },
  { id: "iiqa", label: "IIQA" },
  { id: "aishe", label: "AISHE Certification" },
  { id: "ssr", label: "SSR" },
  { id: "naac-grade", label: "NAAC - A GRADE" },
  { id: "mous", label: "MOUs" },
  { id: "documents", label: "IQAC - NAAC Documents" },
];

const IQAC_INTRO = `The Internal Quality Assurance Cell (IQAC) was proposed by the National Assessment and Accreditation Council (NAAC) for performance evaluation, assessment, and quality upgradation of institutions of higher education. Quality enhancement is a continuous process, and the IQAC's primary task is to develop a system for purposeful, consistent, and catalytic improvement in the performance of institutions.`;

const IQAC_FUNCTIONS = [
  "Development and application of quality benchmarks/parameters for various academic and administrative activities of the institution.",
  "Facilitating the creation of a learner-centric environment conducive to quality education and faculty maturation to adopt the required knowledge and technology for participatory teaching and learning process.",
  "Arrangement for feedback response from students, parents and other stakeholders on quality-related institutional processes.",
  "Dissemination of information on various quality parameters of higher education.",
  "Organization of inter and intra institutional workshops, seminars on quality related themes and promotion of quality circles.",
  "Documentation of the various programmes/activities leading to quality improvement.",
  "Acting as a nodal agency of the Institution for coordinating quality-related activities, including adoption and dissemination of best practices.",
  "Development and maintenance of institutional database through MIS for the purpose of maintaining/enhancing the institutional quality.",
  "Development of Quality Culture in the institution.",
  "Preparation of the Annual Quality Assurance Report (AQAR) as per guidelines and parameters of NAAC, to be submitted to NAAC.",
];

const IQAC_BENEFITS = [
  "Ensure heightened level of clarity and focus in institutional functioning towards quality enhancement.",
  "Ensure internalization of the quality culture.",
  "Ensure enhancement and coordination among various activities of the institution and institutionalize all good practices.",
  "Provide a sound basis for decision-making to improve institutional functioning.",
  "Act as a dynamic system for quality changes in HEIs.",
  "Build an organised methodology of documentation and internal communication.",
];

/** Files under `public/assets/topbar/` — served from site root (outside the hash router). */
const IQAC_CONSTITUTION_PDF = "/assets/topbar/IQAC_Constitution.pdf";
/** IIQA — filename must match file in `public/assets/topbar/` (plus signs are literal in the path). */
const IQAC_IIQA_PDF =
  "/assets/topbar/04+IIQA-INSTUTIONAL+INFORMATION+FOR+QUALITY+ASSESSMENT.pdf";
const IQAC_AISHE_PDF = "/assets/topbar/08+AISHE+Certification.pdf";
const IQAC_SSR_PDF = "/assets/topbar/SSR+ASRAM+Cyc.pdf";
const IQAC_NAAC_CERTIFICATE_PDF = "/assets/topbar/NAAC_Certificate.pdf";
const IQAC_MOUS_PDF = "/assets/topbar/Mous.pdf";

const IQAC_SUB_NAV = [
  "IQAC Home",
  "IQAC Meetings",
  "Initiatives",
  "Funding Opportunities",
  "AQAR Reports",
  "Activities",
  "Annual Reports of IQAC",
  "Feedback and Action Taken Report",
  "External Peer Team Reports",
  "UGC – Undertaking",
  "Academic Audit Proforma",
];

const IQAC_MEETING_1_NOTICE_URL =
  "/assets/topbar/IQAC%20Meeting-04.01.2025%20Notice.pdf";
const IQAC_MEETING_1_MINUTES_URL =
  "/assets/topbar/Meeting-04.01.2025.pdf";
const IQAC_MEETING_1_PRESENTATION_URL = null;
const IQAC_MEETING_1_MEDIA_URL =
  "/assets/topbar/Photos%2004-01-2025.pdf";
const IQAC_MEETING_2_NOTICE_URL =
  "/assets/topbar/16.04.2025%20IQAC%20Meeting%20Circular%20Notice%20(meeting1).pdf";
const IQAC_MEETING_2_MINUTES_URL =
  "/assets/topbar/16.04.2025%20IQAC%20Minutes%20(meeting1).pdf";
const IQAC_MEETING_2_PRESENTATION_URL = null;
const IQAC_MEETING_3_NOTICE_URL =
  "/assets/topbar/30.10.2025%20IQAC%20Notice%20(meeting2).pdf";
const IQAC_MEETING_3_MINUTES_URL =
  "/assets/topbar/30.10.2025%20-%20Minutes%20of%20Meeting.pdf";
const IQAC_MEETING_3_PRESENTATION_URL =
  "/assets/topbar/30.10.2025%20presentation.pdf";
const IQAC_MEETING_4_NOTICE_URL =
  "/assets/topbar/11.02.2026%20-%20IQAQC%20-%20Notice.pdf";
const IQAC_MEETING_4_MINUTES_URL =
  "/assets/topbar/11.02.2026%20-%20IQAC%20Minutes.pdf";
const IQAC_MEETING_4_PRESENTATION_URL =
  "/assets/topbar/11.02.2026%20presentation.pdf";

const IQAC_MEETINGS = [
  {
    no: "1",
    date: "04/01/2025",
    documents: [
      { label: "Notice", url: IQAC_MEETING_1_NOTICE_URL },
      { label: "Presentation", url: IQAC_MEETING_1_PRESENTATION_URL },
      { label: "Minutes", url: IQAC_MEETING_1_MINUTES_URL },
    ],
    mediaUrl: IQAC_MEETING_1_MEDIA_URL,
  },
  {
    no: "2",
    date: "16/04/2025",
    documents: [
      { label: "Notice", url: IQAC_MEETING_2_NOTICE_URL },
      { label: "Presentation", url: IQAC_MEETING_2_PRESENTATION_URL },
      { label: "Minutes", url: IQAC_MEETING_2_MINUTES_URL },
    ],
    mediaUrl: null,
  },
  {
    no: "3",
    date: "30/10/2025",
    documents: [
      { label: "Notice", url: IQAC_MEETING_3_NOTICE_URL },
      { label: "Presentation", url: IQAC_MEETING_3_PRESENTATION_URL },
      { label: "Minutes", url: IQAC_MEETING_3_MINUTES_URL },
    ],
    mediaUrl: null,
  },
  {
    no: "4",
    date: "11/02/2026",
    documents: [
      { label: "Notice", url: IQAC_MEETING_4_NOTICE_URL },
      { label: "Presentation", url: IQAC_MEETING_4_PRESENTATION_URL },
      { label: "Minutes", url: IQAC_MEETING_4_MINUTES_URL },
    ],
    mediaUrl: "/assets/topbar/11-02-2026%20video%20link.mp4",
  },
];

const IQAC_AQAR_YEARS = [
  {
    label: "2023-24",
    url: "https://www.vrsiddhartha.ac.in/wp-content/uploads/2019/09/AQAR-2023-24.pdf",
  },
  {
    label: "2022-23",
    url: "https://www.vrsiddhartha.ac.in/wp-content/uploads/2019/09/AQAR-2022-23-Final-report-submitted-26.03.2024-1.pdf",
  },
];

const IQAC_ACTIVITY_YEARS = [
  {
    label: "Activities during 2023-24",
    url: "https://www.vrsiddhartha.ac.in/iqac-activities-2023-24/",
  },
  {
    label: "Activities during 2022-23",
    url: "https://www.vrsiddhartha.ac.in/iqac-activities-during-2022_23/",
  },
  {
    label: "Activities during 2021-22",
    url: "https://www.vrsiddhartha.ac.in/iqac-activities-during-2021-22/",
  },
];

const IQAC_FEEDBACK_REPORTS = [
  {
    sno: "01",
    year: "2014-15",
    reportUrl:
      "https://www.vrsiddhartha.ac.in/wp-content/uploads/2020/06/A_T_R-2014-15_06062020.pdf",
  },
];

const IQAC_AUDIT_PROFORMA = [
  {
    label: "Old Academic Audit Proforma",
    url: "https://www.vrsiddhartha.ac.in/wp-content/uploads/2021/08/Old-Academic-Audit.pdf",
  },
  {
    label: "Revised Academic Audit Proforma",
    url: "https://www.vrsiddhartha.ac.in/wp-content/uploads/2021/08/Revised-Academic-audit.pdf",
  },
  {
    label: "Revised Form",
    url: "https://www.vrsiddhartha.ac.in/wp-content/uploads/2019/09/finalised-Academic-audit-form-07-08-2025-1.pdf",
  },
];

function IqacMeetingsTable() {
  return (
    <section className="mb-10" aria-labelledby="iqac-meetings-heading">
      <h2
        id="iqac-meetings-heading"
        className="mb-4 text-[1.125rem] font-bold text-[#223F7F] md:text-[1.25rem]"
      >
        IQAC Meetings
      </h2>
      <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
        <table className="w-full border-collapse text-left text-[0.9375rem] text-[#374151]">
          <thead className="bg-[#223F7F] text-white">
            <tr>
              <th className="px-4 py-3 font-semibold">Meeting No.</th>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Meeting Documents</th>
              <th className="px-4 py-3 font-semibold">Photos/Videos</th>
            </tr>
          </thead>
          <tbody>
            {IQAC_MEETINGS.map((m) => (
              <tr key={m.no} className="border-t border-[#E5E7EB]">
                <td className="px-4 py-3">{m.no}</td>
                <td className="px-4 py-3">{m.date}</td>
                <td className="px-4 py-3">
                  <ul className="space-y-1">
                    {m.documents.map((d) => (
                      <li key={d.label}>
                        {d.url ? (
                          <a
                            href={d.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-semibold text-[#223F7F] underline underline-offset-2 hover:text-[#008C8C]"
                          >
                            {d.label}
                          </a>
                        ) : (
                          <span
                            className="font-semibold text-[#9CA3AF] cursor-default"
                            aria-disabled="true"
                          >
                            {d.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="px-4 py-3">
                  {m.mediaUrl ? (
                    <a
                      href={m.mediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#223F7F] underline underline-offset-2 hover:text-[#008C8C]"
                    >
                      View
                    </a>
                  ) : (
                    <span
                      className="font-semibold text-[#9CA3AF] cursor-default"
                      aria-disabled="true"
                    >
                      View
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function IqacInternalContent() {
  return (
    <article
      className={`${T.font.family} text-[#191919]`}
      aria-labelledby="iqac-internal-title"
    >
      <h1
        id="iqac-internal-title"
        className="mb-6 text-[1.5rem] font-bold text-[#223F7F] md:text-[1.75rem]"
      >
        Internal Quality Assurance Cell (IQAC)
      </h1>

      <section className="mb-10">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
          {IQAC_SUB_NAV.map((item) => (
            <li
              key={item}
              className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-[0.9375rem] text-[#374151]"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-[1.125rem] font-bold text-[#223F7F] md:text-[1.25rem]">
          Functions
        </h2>
        <ol className="list-decimal space-y-3 pl-5 text-[0.9375rem] leading-relaxed text-[#374151] md:text-[1rem] md:leading-[1.65]">
          {IQAC_FUNCTIONS.map((text, i) => (
            <li key={i}>{text}</li>
          ))}
        </ol>
      </section>

      <IqacMeetingsTable />


      <section className="mb-10">
        <h2 className="mb-4 text-[1.125rem] font-bold text-[#223F7F] md:text-[1.25rem]">
          IQAC Initiatives
        </h2>
        <p className="text-[0.9375rem] italic text-[#6B7280]">
          Details to be updated.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-[1.125rem] font-bold text-[#223F7F] md:text-[1.25rem]">
          Annual Quality Assurance Reports (AQAR)
        </h2>
        <ul className="space-y-2 text-[0.9375rem] text-[#374151]">
          {IQAC_AQAR_YEARS.map((y) => (
            <li
              key={y.label}
              className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2"
            >
              <a
                href={y.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#223F7F] underline underline-offset-2 hover:text-[#008C8C]"
              >
                {y.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-[1.125rem] font-bold text-[#223F7F] md:text-[1.25rem]">
          IQAC Activities
        </h2>
        <p className="mb-4 text-[0.9375rem] leading-relaxed text-[#374151] md:text-[1rem]">
          IQAC conducts various programs in the college for faculty, staff and
          students to promote the quality.
        </p>
        <ul className="space-y-2 text-[0.9375rem] text-[#374151]">
          {IQAC_ACTIVITY_YEARS.map((a) => (
            <li
              key={a.label}
              className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2"
            >
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#223F7F] underline underline-offset-2 hover:text-[#008C8C]"
              >
                {a.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="mb-4 text-[1.125rem] font-bold text-[#223F7F] md:text-[1.25rem]">
          Feedback and Action Taken Report
        </h2>
        <div className="overflow-x-auto rounded-lg border border-[#E5E7EB]">
          <table className="w-full border-collapse text-left text-[0.9375rem] text-[#374151]">
            <thead className="bg-[#223F7F] text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">S. No.</th>
                <th className="px-4 py-3 font-semibold">Year</th>
                <th className="px-4 py-3 font-semibold">Report</th>
              </tr>
            </thead>
            <tbody>
              {IQAC_FEEDBACK_REPORTS.map((r) => (
                <tr key={r.sno} className="border-t border-[#E5E7EB]">
                  <td className="px-4 py-3">{r.sno}</td>
                  <td className="px-4 py-3">{r.year}</td>
                  <td className="px-4 py-3">
                    <a
                      href={r.reportUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#223F7F] underline underline-offset-2 hover:text-[#008C8C]"
                    >
                      View
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mb-2">
        <h2 className="mb-4 text-[1.125rem] font-bold text-[#223F7F] md:text-[1.25rem]">
          Academic Audit Proforma
        </h2>
        <ul className="space-y-2 text-[0.9375rem] text-[#374151]">
          {IQAC_AUDIT_PROFORMA.map((p) => (
            <li
              key={p.label}
              className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2"
            >
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#223F7F] underline underline-offset-2 hover:text-[#008C8C]"
              >
                {p.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function IqacPdfEmbed({ title, pdfUrl, iframeTitle }) {
  const slug = title.replace(/\s+/g, "-").toLowerCase();
  return (
    <section className={T.font.family} aria-labelledby={`iqac-pdf-${slug}`}>
      <h1
        id={`iqac-pdf-${slug}`}
        className="mb-4 text-[1.5rem] font-bold text-[#223F7F] md:text-[1.75rem]"
      >
        {title}
      </h1>
      <div
        className="relative w-full overflow-hidden rounded-xl border border-[#e5e7eb] bg-[#525659] shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
        style={{ minHeight: "min(85vh, 900px)" }}
      >
        <iframe
          title={iframeTitle}
          src={pdfUrl}
          className="block h-[min(85vh,900px)] w-full border-0"
        />
      </div>
    </section>
  );
}

function IqacPage() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get("t") || "about";

  const active = useMemo(() => {
    const valid = SIDEBAR.some((s) => s.id === tab);
    return valid ? tab : "about";
  }, [tab]);

  const activeLabel =
    SIDEBAR.find((s) => s.id === active)?.label ?? "About IQAC";

  const { hideHero } = useHero();

  useLayoutEffect(() => {
    hideHero();
  }, [hideHero]);

  return (
    <div className="iqac-page w-full min-h-screen bg-white">
      <div
        className="relative mx-auto max-w-[1440px] px-4 py-8 sm:px-6 md:px-10 md:py-10 lg:px-[120px] lg:py-12"
        style={{
          backgroundImage: `
            radial-gradient(circle at 12% 18%, rgba(34, 63, 127, 0.06) 0%, transparent 42%),
            radial-gradient(circle at 88% 72%, rgba(0, 140, 140, 0.05) 0%, transparent 38%)
          `,
        }}
      >
        <div className="lg:grid lg:grid-cols-[minmax(220px,280px)_minmax(0,1fr)] lg:gap-10 xl:gap-14">
          <aside className="mb-6 lg:sticky lg:top-[140px] lg:mb-0 lg:self-start">
            <nav
              aria-label="IQAC sections"
              className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0 lg:pr-1"
            >
              {SIDEBAR.map((item) => {
                const isItemActive = item.id === active;
                return (
                  <NavLink
                    key={item.id}
                    to={
                      item.id === "about"
                        ? "/iqac-naac"
                        : item.id === "documents"
                          ? "/mcIQACDetails"
                          : `/iqac-naac?t=${item.id}`
                    }
                    aria-current={isItemActive ? "page" : undefined}
                    className={[
                      `${T.font.family} group relative shrink-0 overflow-hidden rounded-lg bg-[#223F7F] px-4 py-2.5 text-left text-[0.8125rem] font-semibold text-white transition-all duration-200 hover:bg-[#1b3368] lg:w-full lg:py-3 lg:text-[0.875rem]`,
                      isItemActive
                        ? "pl-5 shadow-[0_8px_20px_rgba(34,63,127,0.3)] before:absolute before:left-0 before:top-0 before:h-full before:w-1.5 before:bg-[#22C55E] before:content-['']"
                        : "hover:shadow-sm",
                    ].join(" ")}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </aside>

          <main className="min-w-0 border-t border-[#E5E7EB] pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0 xl:pl-12">
            {active === "about" ? (
              <article className={`${T.font.family} text-[#191919]`}>
                <p className="mb-2 text-center text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-[#008C8C]">
                  IQAC
                </p>
                <h1 className="mb-6 text-center text-[1.5rem] font-bold leading-tight text-[#223F7F] sm:text-[1.75rem] md:text-[2rem]">
                  Internal Quality Assurance Cell (IQAC)
                </h1>
                <p className="mb-10 text-left text-[1rem] leading-relaxed text-[#374151] md:text-[1.0625rem]">
                  {IQAC_INTRO}
                </p>

                <h2 className="mb-6 text-center text-[1.25rem] font-bold text-[#223F7F] md:text-[1.375rem]">
                  Functions of IQAC
                </h2>
                <ol className="mb-12 list-decimal space-y-4 pl-5 text-[0.9375rem] leading-relaxed text-[#374151] md:text-[1rem] md:leading-[1.65]">
                  {IQAC_FUNCTIONS.map((text, i) => (
                    <li key={i}>{text}</li>
                  ))}
                </ol>

                <h2 className="mb-6 text-center text-[1.25rem] font-bold text-[#223F7F] md:text-[1.375rem]">
                  Benefits of IQAC
                </h2>
                <ol className="list-decimal space-y-4 pl-5 text-[0.9375rem] leading-relaxed text-[#374151] md:text-[1rem] md:leading-[1.65]">
                  {IQAC_BENEFITS.map((text, i) => (
                    <li key={i}>{text}</li>
                  ))}
                </ol>
              </article>
            ) : active === "internal" ? (
              <IqacInternalContent />
            ) : active === "constitution" ? (
              <IqacPdfEmbed
                title="Constitution"
                pdfUrl={IQAC_CONSTITUTION_PDF}
                iframeTitle="IQAC Constitution PDF"
              />
            ) : active === "minutes" ? (
              <IqacMeetingsTable />
            ) : active === "iiqa" ? (
              <IqacPdfEmbed
                title="IIQA"
                pdfUrl={IQAC_IIQA_PDF}
                iframeTitle="IIQA institutional information for quality assessment PDF"
              />
            ) : active === "aishe" ? (
              <IqacPdfEmbed
                title="AISHE Certification"
                pdfUrl={IQAC_AISHE_PDF}
                iframeTitle="AISHE certification PDF"
              />
            ) : active === "ssr" ? (
              <IqacPdfEmbed
                title="SSR"
                pdfUrl={IQAC_SSR_PDF}
                iframeTitle="SSR ASRAM PDF"
              />
            ) : active === "naac-grade" ? (
              <IqacPdfEmbed
                title="NAAC - A GRADE"
                pdfUrl={IQAC_NAAC_CERTIFICATE_PDF}
                iframeTitle="NAAC certificate PDF"
              />
            ) : active === "mous" ? (
              <IqacPdfEmbed
                title="MOUs"
                pdfUrl={IQAC_MOUS_PDF}
                iframeTitle="MOUs PDF"
              />
            ) : (
              <section
                className={`${T.font.family}`}
                aria-labelledby="iqac-section-title"
              >
                <h1
                  id="iqac-section-title"
                  className="text-[1.5rem] font-bold text-[#223F7F] md:text-[1.75rem]"
                >
                  {activeLabel}
                </h1>
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default IqacPage;
