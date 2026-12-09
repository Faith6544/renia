"use client";

import Link from "next/link";

import Accordion from "@/components/ui/Accordion";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import { useLanguage } from "@/context/LanguageContext";

export default function FaqContent() {
  const { t } = useLanguage();
  const page = t.faqPage;

  return (
    <main>
      {/* Hero — /public/images/hero-home.jpg (alternated with hero-pro). */}
      <PageHero
        image="/images/hero-home.jpg"
        imageClassName="object-[45%_30%]"
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        primary={{ label: t.nav.contact, href: "/contact" }}
      />

      <Section tone="green" className="scroll-mt-24" aria-label={page.title}>
        <h2 className="sr-only">{page.title}</h2>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-none lg:col-span-4">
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

          <div className="order-1 lg:order-none lg:col-span-8">
            <Accordion items={page.items} />
          </div>
        </div>
      </Section>
    </main>
  );
}