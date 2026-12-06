"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { IMG } from "@/lib/images";

import HomeForm from "@/components/forms/HomeForm";
import ProForm from "@/components/forms/ProForm";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_DISPLAY,
  WEBSITE_DISPLAY,
  WEBSITE_URL,
} from "@/lib/site";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.9 5-1.3A10 10 0 1 0 12 2Z" />
    </svg>
  );
}

// QR code (real image). White square + padding keeps it scannable.
function ContactQr({ label }: { label: string }) {
  const { language } = useLanguage();
  return (
    <div className="inline-flex flex-col items-center text-center">
      <div className="bg-white p-2">
        <Image
          src="/images/qrcode.png"
          alt={getImageAlt("/images/qrcode.png", language)}
          width={900}
          height={1200}
          className="h-32 w-32 object-contain"
        />
      </div>
      <p className="mt-3 max-w-[12rem] type-small text-white/90">{label}</p>
    </div>
  );
}

export default function ContactContent() {
  const { t, language } = useLanguage();
  const page = t.contact;
  const card = t.contactCard;
  const whatsappHref = buildWhatsAppUrl(page.whatsappPrefill);
  const searchParams = useSearchParams();
  const [audience, setAudience] = useState<"home" | "pro">("home");
  const [proSectorIndex, setProSectorIndex] = useState(-1);

  // Read query on load and on every query change (client nav included).
  useEffect(() => {
    const forValue = searchParams.get("for");
    const sectorValue = searchParams.get("sector");

    if (forValue === "home" || forValue === "pro") {
      setAudience(forValue);
      // Scroll to the quote form with existing offset.
      requestAnimationFrame(() => {
        document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    if (sectorValue === "airbnb") {
      const idx = t.forms.sectors.findIndex((s) => s.toLowerCase().includes("airbnb"));
      setProSectorIndex(idx >= 0 ? idx : 4); // fallback to known index
    } else {
      setProSectorIndex(-1);
    }
  }, [searchParams, t.forms.sectors]);

  return (
    <main className="relative">
      {/* Hero - contact image (friendly contact scene). */}
      <PageHero
        image={IMG.contactHero}
        imageClassName="object-[50%_45%]"
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        primary={{ label: page.formEyebrow, href: "#quote" }}
      />

      {/* Contact details */}
      <Section id="whatsapp" tone="cream" className="scroll-mt-20">
        <SectionHeading eyebrow={page.detailsEyebrow} title={page.detailsTitle} />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-lg bg-white">
              <div className="relative aspect-[4/3] bg-cream-50">
                <Image
                  src={IMG.contactWhatsapp}
                  alt={language === "fr" ? "Contacter Renia Services sur WhatsApp" : "Contact Renia Services on WhatsApp"}
                  fill
                  sizes="(min-width: 1024px) 35vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-7 sm:p-9">
              <p className="font-heading text-[1.125rem] font-semibold text-ink">
                {page.whatsappTitle}
              </p>
              <p className="mt-4 type-body text-muted">
                {page.whatsappText}
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-dark mt-6 inline-flex items-center gap-2"
              >
                <WhatsAppIcon />
                {page.whatsappButton}
              </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-white p-7 sm:p-8">
                <p className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                  {page.areaLabel}
                </p>
                <p className="mt-3 text-base font-medium leading-snug text-ink">
                  {page.areaValue}
                </p>
              </div>

              <div className="rounded-lg bg-white p-7 sm:p-8">
                <p className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                  {page.phoneLabel}
                </p>
                <a
                  href={`tel:${CONTACT_PHONE}`}
                  className="mt-3 block text-base font-medium leading-snug text-ink transition-colors hover:text-green-main"
                >
                  {page.phoneValue}
                </a>
              </div>

              <div className="rounded-lg bg-white p-7 sm:p-8">
                <p className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                  {page.emailLabel}
                </p>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="mt-3 block break-all text-base font-medium leading-snug text-ink transition-colors hover:text-green-main"
                >
                  {page.emailValue}
                </a>
              </div>

              <div className="rounded-lg bg-white p-7 sm:p-8">
                <p className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                  {page.hoursLabel}
                </p>
                <p className="mt-3 text-base font-medium leading-snug text-ink">
                  {page.hoursValue}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 rounded-lg bg-white px-6 py-5 text-base text-muted sm:flex-row sm:items-center sm:justify-between">
              <p>{t.footer.areaLabel} — {t.footer.area}</p>
              <Link href="/contact#quote" className="pill-link">
                {page.formEyebrow} →
              </Link>
            </div>
          </div>
        </div>
      </Section>

      {/* Flyer 2 — Let's stay in touch */}
      <Section tone="green" spacing="compact">
        <div className="relative overflow-hidden rounded-md bg-green-dark p-8 text-white sm:p-12 lg:p-14">
          <div className="relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <p className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.22em] text-gold">
                {card.eyebrow}
              </p>
              <h2 className="mt-5 max-w-2xl text-balance font-heading text-[1.125rem] font-semibold leading-snug text-white">
                {card.title}
              </h2>

              <dl className="mt-10 space-y-6">
                <div>
                  <dt className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-white/90">
                    {card.phoneLabel}
                  </dt>
                  <dd className="mt-2">
                    <a href={`tel:${CONTACT_PHONE}`} className="inline-flex items-center gap-3 text-base font-medium leading-tight text-cream transition-colors hover:text-gold">
                      {CONTACT_PHONE_DISPLAY}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-white/90">
                    {card.emailLabel}
                  </dt>
                  <dd className="mt-2">
                    <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-3 break-all text-base font-medium leading-tight text-cream transition-colors hover:text-gold">
                      {CONTACT_EMAIL}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-white/90">
                    {card.websiteLabel}
                  </dt>
                  <dd className="mt-2">
                    <a href={WEBSITE_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-base font-medium leading-tight text-cream transition-colors hover:text-gold">
                      {WEBSITE_DISPLAY}
                    </a>
                  </dd>
                </div>
              </dl>

              <p className="mt-10 font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.22em] text-white/90">
                {card.signature}
              </p>
            </div>

            <div className="flex flex-col items-center gap-6 lg:col-span-5 lg:items-end">
              <ContactQr label={card.qrLabel} />
              <p className="max-w-sm text-center text-base font-medium leading-snug text-white lg:text-right">
                {card.tagline}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Contact form */}
      <Section id="quote" tone="white" className="scroll-mt-28">
        <span id="contact-form" className="block scroll-mt-28" aria-hidden="true" />
        <SectionHeading
          eyebrow={page.formEyebrow}
          title={t.forms.formTitle}
          intro={t.forms.formIntro}
        />

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-lg bg-bone p-7 sm:p-10">
            <div className="mb-10">
              <p className="field-label">{t.forms.youAre}</p>
              <div role="group" aria-label={t.forms.youAre} className="grid gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setAudience("home")}
                  aria-pressed={audience === "home"}
                  className={`min-h-[3.5rem] w-full rounded-lg border px-5 py-3.5 text-sm font-bold transition-colors duration-200 sm:text-base ${audience === "home" ? "border-green-main bg-green-main text-white" : "border-green-main bg-white text-green-main hover:border-green-main hover:bg-green-light"}`}
                >
                  {t.forms.individual}
                </button>
                <button
                  type="button"
                  onClick={() => setAudience("pro")}
                  aria-pressed={audience === "pro"}
                  className={`min-h-[3.5rem] w-full rounded-lg border px-5 py-3.5 text-sm font-bold transition-colors duration-200 sm:text-base ${audience === "pro" ? "border-green-main bg-green-main text-white" : "border-green-main bg-white text-green-main hover:border-green-main hover:bg-green-light"}`}
                >
                  {t.forms.professional}
                </button>
              </div>
            </div>

            {audience === "home" ? <HomeForm /> : <ProForm initialSectorIndex={proSectorIndex} key={`pro-${proSectorIndex}`} />}
          </div>
        </div>
      </Section>
    </main>
  );
}
