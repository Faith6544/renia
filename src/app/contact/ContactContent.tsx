"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import HomeForm from "@/components/forms/HomeForm";
import ProForm from "@/components/forms/ProForm";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { IMG } from "@/lib/images";
import {
  buildWhatsAppUrl,
  CONTACT_EMAIL,
  CONTACT_PHONE,
} from "@/lib/site";

const YVELINES_MAP_EMBED =
  "https://www.openstreetmap.org/export/embed.html?bbox=1.4467%2C48.4386%2C2.2296%2C49.0842&layer=mapnik";
const YVELINES_GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Yvelines/@48.7615,1.8255,10z/data=!3m1!4b1";
const YVELINES_OPENSTREETMAP_URL =
  "https://www.openstreetmap.org/relation/7457#map=10/48.7615/1.8377";

function WhatsAppIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.9 5-1.3A10 10 0 1 0 12 2Z" />
    </svg>
  );
}

export default function ContactContent() {
  const { t, language } = useLanguage();
  const page = t.contact;
  const whatsappPrefill =
    language === "fr"
      ? "Bonjour RENIA SERVICES, je souhaite vous contacter."
      : "Hello RENIA SERVICES, I would like to get in touch.";
  const whatsappHref = buildWhatsAppUrl(whatsappPrefill);
  const searchParams = useSearchParams();
  const [audience, setAudience] = useState<"home" | "pro">("home");
  const [proSectorIndex, setProSectorIndex] = useState(-1);

  useEffect(() => {
    const forValue = searchParams.get("for");
    const sectorValue = searchParams.get("sector");

    // Keep state changes inside the frame callback so the effect never
    // cascades a render synchronously, and scroll once the layout is ready.
    const frame = requestAnimationFrame(() => {
      if (forValue === "home" || forValue === "pro") {
        setAudience(forValue);
        document
          .getElementById("quote")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      if (sectorValue === "airbnb") {
        const index = t.forms.sectors.findIndex((sector) =>
          sector.toLowerCase().includes("airbnb"),
        );
        setProSectorIndex(index);
      } else {
        setProSectorIndex(-1);
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [searchParams, t.forms.sectors]);

  return (
    <main className="relative">
      <PageHero
        image={IMG.contactHero}
        imageClassName="object-[50%_45%]"
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        primary={{ label: page.formEyebrow, href: "#quote" }}
      />

      {/* Contact details and WhatsApp. */}
      <Section id="whatsapp" tone="cream" className="scroll-mt-20">
        <SectionHeading
          eyebrow={page.detailsEyebrow}
          title={page.detailsTitle}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-stretch">
          <div className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-lg bg-white p-7 sm:col-span-2 sm:p-8">
              <p className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                {page.areaLabel}
              </p>
              <p className="mt-3 text-base font-medium leading-snug text-ink">
                {page.areaValue}
              </p>
              <p className="mt-3 type-small text-muted">
                {language === "fr"
                  ? "Carte interactive : explorez la zone d’intervention dans les Yvelines."
                  : "Interactive map: explore our service area across Yvelines."}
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

            <div className="rounded-lg bg-green-main p-7 text-white sm:col-span-2 sm:p-8">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-2xl">
                  <p className="font-heading text-[1.125rem] font-semibold text-white">
                    {page.whatsappTitle}
                  </p>
                  <p className="mt-3 type-body text-white/85">
                    {page.whatsappText}
                  </p>
                </div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-gold inline-flex shrink-0 items-center gap-2 self-start"
                >
                  <WhatsAppIcon />
                  {page.whatsappButton}
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-lg border border-line/70 bg-white">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line/70 px-6 py-5 sm:px-7">
              <div>
                <p className="font-heading text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-muted">
                  {language === "fr" ? "Zone d’intervention" : "Service area"}
                </p>
                <p className="mt-2 text-base font-medium text-ink">
                  Yvelines (78), France
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={YVELINES_GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-md border border-green-main/20 px-4 py-2 font-heading text-sm font-semibold text-green-main transition-colors hover:bg-green-light"
                >
                  {language === "fr" ? "Ouvrir dans Google Maps" : "Open in Google Maps"}
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={YVELINES_OPENSTREETMAP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-md px-2 py-2 font-heading text-sm font-semibold text-muted transition-colors hover:text-green-main"
                >
                  OpenStreetMap
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="relative min-h-[340px] flex-1 bg-renia-mint sm:min-h-[400px] lg:min-h-[360px]">
              <iframe
                title={language === "fr" ? "Carte de la zone d’intervention RENIA SERVICES dans les Yvelines" : "RENIA SERVICES service area map in Yvelines"}
                src={YVELINES_MAP_EMBED}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/95 px-3 py-1.5 font-heading text-xs font-semibold uppercase tracking-[0.08em] text-green-main shadow-sm">
                Yvelines (78)
              </span>
            </div>
            <p className="border-t border-line/70 px-6 py-4 type-small text-muted sm:px-7">
              {language === "fr"
                ? "La carte montre le département des Yvelines. Déplacez-vous et zoomez pour explorer la zone."
                : "The map shows the Yvelines area. Pan and zoom to explore the service area."}
            </p>
          </div>
        </div>
      </Section>

      {/* Write us: quote form. */}
      <Section id="quote" tone="white" className="scroll-mt-28">
        <SectionHeading
          eyebrow={page.formEyebrow}
          title={t.forms.formTitle}
          intro={t.forms.formIntro}
        />

        <div className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-lg bg-bone p-7 sm:p-10">
            <div className="mb-10">
              <p className="field-label">{t.forms.youAre}</p>
              <div
                role="group"
                aria-label={t.forms.youAre}
                className="grid gap-3 sm:grid-cols-2"
              >
                <button
                  type="button"
                  onClick={() => setAudience("home")}
                  aria-pressed={audience === "home"}
                  className={`min-h-[3.5rem] w-full rounded-lg border px-5 py-3.5 text-sm font-bold transition-colors duration-200 sm:text-base ${
                    audience === "home"
                      ? "border-green-main bg-green-main text-white"
                      : "border-green-main bg-white text-green-main hover:bg-green-light"
                  }`}
                >
                  {t.forms.individual}
                </button>
                <button
                  type="button"
                  onClick={() => setAudience("pro")}
                  aria-pressed={audience === "pro"}
                  className={`min-h-[3.5rem] w-full rounded-lg border px-5 py-3.5 text-sm font-bold transition-colors duration-200 sm:text-base ${
                    audience === "pro"
                      ? "border-green-main bg-green-main text-white"
                      : "border-green-main bg-white text-green-main hover:bg-green-light"
                  }`}
                >
                  {t.forms.professional}
                </button>
              </div>
            </div>

            {audience === "home" ? (
              <HomeForm />
            ) : (
              <ProForm
                initialSectorIndex={proSectorIndex}
                key={`pro-${proSectorIndex}`}
              />
            )}
          </div>
        </div>
      </Section>
    </main>
  );
}
