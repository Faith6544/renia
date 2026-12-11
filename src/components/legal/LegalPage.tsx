"use client";

import { useEffect } from "react";

import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import {
  HERO_CONTENT_LEGAL_CLASSES,
  HERO_SECTION_CLASSES,
} from "@/components/ui/heroStyles";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export type LegalSection = {
  title: string;
  paragraphs: string[];
  /** Optional stable anchor, used by footer links such as /#cookies. */
  id?: string;
};

export type LegalContent = {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
  contact: {
    promptBefore: string;
    promptAfter: string;
    cta: string;
  };
};

type LegalPageProps = {
  content: Record<"en" | "fr", LegalContent>;
};

export default function LegalPage({ content }: LegalPageProps) {
  const { language } = useLanguage();
  const doc = content[language];

  // Re-apply the footer's deep link (for example #cookies) once the content
  // for the active language is on screen. This also covers direct visits and
  // refreshes where the language is restored from the session after hydration.
  useEffect(() => {
    let frame = 0;

    const scrollToHash = () => {
      if (frame) window.cancelAnimationFrame(frame);

      const hash = window.location.hash;
      if (!hash || hash.length < 2) return;

      const id = decodeURIComponent(hash.slice(1));
      frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ block: "start" });
      });
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.removeEventListener("hashchange", scrollToHash);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [language]);

  return (
    <main>
      <section className={HERO_SECTION_CLASSES}>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-main via-green-main/70 to-green-main/95" />

        <Container className={HERO_CONTENT_LEGAL_CLASSES}>
          <p className="type-label text-gold">{doc.eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-balance type-page-title">
            {doc.title}
          </h1>
          <p className="mt-4 max-w-3xl type-lead text-white">{doc.intro}</p>
          <p className="mt-6 font-heading text-xs font-semibold uppercase tracking-[0.22em] text-white">
            {doc.updated}
          </p>
        </Container>
      </section>

      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <nav aria-label={doc.title}>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-ink">
                {doc.title}
              </p>
              <ul className="mt-5 space-y-3 text-base">
                {doc.sections.map((section, index) => (
                  <li key={section.title}>
                    <a
                      href={`#${section.id ?? `section-${index + 1}`}`}
                      className="inline-flex items-start gap-3 font-medium text-ink transition-colors hover:text-green-main"
                    >
                      <span className="font-heading text-sm leading-6 text-gold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="space-y-10 lg:col-span-8">
            {doc.sections.map((section, index) => (
              <article
                key={section.title}
                id={section.id ?? `section-${index + 1}`}
                className="scroll-mt-28 rounded-lg bg-white p-7 sm:p-10"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-heading text-2xl leading-none text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="type-section-title">{section.title}</h2>
                </div>
                <div className="mt-5 space-y-4 text-base leading-relaxed text-ink">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}

            <div className="flex flex-col gap-4 rounded-lg bg-bone p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <p className="max-w-md text-base leading-relaxed text-ink">
                {doc.contact.promptBefore}{" "}
                <a
                  href="mailto:contact@reniaservices.fr"
                  className="font-medium text-green-main underline decoration-gold/50 underline-offset-4 transition-colors hover:text-gold"
                >
                  contact@reniaservices.fr
                </a>
                {doc.contact.promptAfter}
              </p>
              <Link href="/contact#quote" className="pill-link shrink-0 self-start">
                {doc.contact.cta}
              </Link>
            </div>
          </div>
        </div>
      </Section>
    </main>
  );
}
