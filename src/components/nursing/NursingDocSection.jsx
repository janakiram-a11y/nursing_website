import React, { useState } from "react";
import PageSection from "@/features/common/layout/PageContainer";
import { T } from "@/theme";
import { FiChevronDown } from "react-icons/fi";

const prose = T.typography.sectionBodyJustify;

export function SectionHeading({ eyebrow, title, id }) {
  return (
    <div className="mb-[24px] md:mb-[32px]">
      {eyebrow && (
        <p className="mb-2 text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-[#008C8C]">
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={`${T.font.family} text-[1.5rem] font-bold tracking-tight text-[#223F7F] md:text-[1.875rem] lg:text-[2.25rem]`}
      >
        {title}
      </h2>
      <div className="mt-[12px] h-[3px] w-[48px] rounded-full bg-[#008C8C]" aria-hidden />
    </div>
  );
}

function FaqItem({ question, answer, open, onToggle }) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-white shadow-sm">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left md:px-6 md:py-5"
        onClick={onToggle}
        aria-expanded={open}
      >
        <span className={`${T.font.family} text-[1rem] font-semibold text-[#223F7F] md:text-[1.0625rem]`}>
          {question}
        </span>
        <span
          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#008C8C1A] text-[#008C8C] transition-transform ${open ? "rotate-180" : ""}`}
          aria-hidden
        >
          <FiChevronDown size={20} />
        </span>
      </button>
      {open && (
        <div className="border-t border-[#eef0f4] px-5 pb-5 pt-3 md:px-6 md:pb-6">
          <p className={prose}>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default function NursingDocSection({
  id,
  eyebrow,
  title,
  intro,
  paragraphs = [],
  bullets = [],
  subsections = [],
  faqs = [],
  footerNote,
  bg = "bg-white",
  paddingClass = "py-[60px] md:py-[80px]",
  children,
}) {
  const introParas = [
    ...(typeof intro === "string" && intro.trim() ? [intro] : []),
    ...(Array.isArray(intro) ? intro : []),
    ...paragraphs,
  ];

  return (
    <PageSection bg={bg} paddingClass={paddingClass}>
      <SectionHeading eyebrow={eyebrow} title={title} id={id} />

      {introParas.map((p, i) => (
        <p key={i} className={`${prose} ${i > 0 ? "mt-[16px]" : ""} w-full max-w-none`}>
          {p}
        </p>
      ))}

      {bullets.length > 0 && (
        <ul className={`${prose} mt-[20px] list-disc space-y-[10px] pl-5`}>
          {bullets.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      )}

      {subsections.map((sub, si) => (
        <div key={si} className="mt-[32px]">
          {sub.title && (
            <h3 className={`${T.font.family} mb-[12px] text-[1.125rem] font-bold text-[#223F7F] md:text-[1.25rem]`}>
              {sub.title}
            </h3>
          )}
          {sub.intro && <p className={`${prose} mb-[12px]`}>{sub.intro}</p>}
          {Array.isArray(sub.paragraphs) &&
            sub.paragraphs.map((p, pi) => (
              <p key={pi} className={`${prose} ${pi > 0 ? "mt-[12px]" : ""}`}>
                {p}
              </p>
            ))}
          {Array.isArray(sub.bullets) && sub.bullets.length > 0 && (
            <ul className={`${prose} list-disc space-y-[10px] pl-5`}>
              {sub.bullets.map((item, bi) => (
                <li key={bi}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      ))}

      {children}

      {faqs.length > 0 && (
        <div className="mt-[32px] flex max-w-[1100px] flex-col gap-[12px]">
          {faqs.map((f, i) => (
            <FaqAccordion key={i} question={f.question} answer={f.answer} />
          ))}
        </div>
      )}

      {footerNote && (
        <p className={`${prose} mt-[32px] italic text-[#64748B]`}>{footerNote}</p>
      )}
    </PageSection>
  );
}

function FaqAccordion({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <FaqItem
      question={question}
      answer={answer}
      open={open}
      onToggle={() => setOpen((v) => !v)}
    />
  );
}

export function NursingBulletGrid({ title, items, bg = "bg-[#EEF2F7]", columns = 2 }) {
  const gridClass =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      : columns === 4
        ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
        : "grid-cols-1 sm:grid-cols-2";

  return (
    <PageSection bg={bg} paddingClass="py-[60px] md:py-[80px]">
      {title && (
        <h2 className={`${T.font.family} mb-[32px] text-[1.75rem] font-bold text-[#223F7F] md:text-[2.25rem]`}>
          {title}
        </h2>
      )}
      <div className={`grid ${gridClass} gap-[16px] md:gap-[20px]`}>
        {items.map((item, i) => (
          <div
            key={i}
            className="content-card flex h-full flex-col rounded-[10px] border border-[#e5e5e5] bg-white p-5 shadow-sm"
          >
            {item.title && (
              <h3 className={`${T.font.family} mb-2 text-[1rem] font-semibold text-[#223F7F] md:text-[1.0625rem]`}>
                {item.title}
              </h3>
            )}
            <p className={`${T.font.family} text-[0.875rem] leading-[1.6] text-justify hyphens-auto [text-wrap:pretty] text-[#4B5563]`}>
              {typeof item === "string" ? item : item.description || item.text}
            </p>
          </div>
        ))}
      </div>
    </PageSection>
  );
}
