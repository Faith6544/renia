"use client";

import Image from "next/image";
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

      {/* Contact details: room image, WhatsApp and direct information. */}
      <Section id="whatsapp" tone="cream" className="scroll-mt-20">
        <SectionHeading
          eyebrow={page.detailsEyebrow}
          title={page.detailsTitle}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="h-full overflow-hidden rounded-lg bg-white">
              <div className="relative aspect-[4/3] bg-cream-50">
                <Image
                  src={IMG.contactWhatsapp}
                  alt={
                    language === "fr"
                      ? "Contacter RENIA SERVICES sur WhatsApp"
                      : "Contact RENIA SERVICES on WhatsApp"
                  }
                  fill
                  quality={90}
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

              <div className="rounded-lg bg-white p-7 sm:col-span-2 sm:p-8">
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
            </div>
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
