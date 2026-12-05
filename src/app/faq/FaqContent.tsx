"use client";

import Link from "next/link";

import Accordion from "@/components/ui/Accordion";
import CtaBand from "@/components/ui/CtaBand";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";

export default function FaqContent() {
  const { t } = useLanguage();
  const page = t.faqPage;

  return (
    <main>
      {/* Hero — /public/images/hero-home.jpg (alternated with hero-pro). */}
      <PageHero
        image="/images/hero-home.jpg"
        imageClassName="object-[45%_45%]"
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        primary={{ label: t.nav.contact, href: "/contact" }}
      />

      <Section tone="green" className="scroll-mt-24">
        <SectionHeading
          eyebrow={page.eyebrow}
          title={page.title}
          intro={page.intro}
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            {/* Blends into the green section: no box, only the text and button. */}
            <div className="bg-green-light p-8 text-ink sm:p-10">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.26em] text-gold">
                {page.eyebrow}
              </p>
              <h2 className="mt-5 font-heading text-[length:var(--text-h2)] font-bold leading-[1.2] tracking-[-0.01em]">
                {page.stillTitle}
              </h2>
              <p className="mt-5 type-body text-muted">
                {page.stillText}
              </p>
              <Link href="/contact#quote" className="btn btn-gold mt-8 w-full">
                {page.stillCta}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Accordion items={page.items} />
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow={page.eyebrow}
        title={page.stillTitle}
        text={page.stillText}
        primaryLabel={page.stillCta}
        primaryHref="/contact#quote"
      />
    </main>
  );
}