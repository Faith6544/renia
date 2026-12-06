"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import Container from "@/components/ui/Container";
import ImageLightbox, { type LightboxItem } from "@/components/ui/ImageLightbox";
import Section from "@/components/ui/Section";
import { useLanguage } from "@/context/LanguageContext";
import {
  reniaHomeCopy,
  type BenefitIcon,
  type ServiceIcon,
} from "@/data/reniaHome";
import { getImageAlt } from "@/lib/imageAlts";
import { SHOW_SAP_BADGE } from "@/lib/site";

type IconProps = { className?: string };

function CleaningIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M9 3h5l1 4H8l1-4Z" />
      <path d="M7 7h9v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7Z" />
      <path d="M16 10h2a2 2 0 0 1 2 2v2" />
      <path d="M8 11h7" />
      <path d="M8 15h7" />
    </svg>
  );
}
function IroningIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 15h14l-1.5 5h-11L5 15Z" />
      <path d="M6 15V9a3 3 0 0 1 3-3h7" />
      <path d="M8 11h8" />
      <path d="M18 6h1" />
    </svg>
  );
}
function SupportIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21.2l7.8-7.7 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
    </svg>
  );
}
function DeepCleanIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3Z" />
      <path d="m18.5 14 .8 1.9 1.9.8-1.9.8-.8 1.9-.8-1.9-1.9-.8 1.9-.8.8-1.9Z" />
      <path d="m5 16 .7 1.6 1.6.7-1.6.7L5 20.6l-.7-1.6-1.6-.7 1.6-.7L5 16Z" />
    </svg>
  );
}
function ShieldIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 3 5 6v5c0 4.5 3 7.6 7 9 4-1.4 7-4.5 7-9V6l-7-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
function LeafIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M20 4C12 4 6 8 6 14a4 4 0 0 0 4 4c6 0 10-6 10-14Z" />
      <path d="M4 21c2-5 6-8 11-10" />
    </svg>
  );
}
function CalendarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </svg>
  );
}
function HeartHandshakeIcon({ className }: IconProps) {
  // Line icon: heart + handshake cue (no fill).
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M19 14.5 13.7 19a2.6 2.6 0 0 1-3.4 0L5 14.5" />
      <path d="m8.5 11.5 2.2 2.2a1.8 1.8 0 0 0 2.6 0l2.2-2.2" />
      <path d="M20.2 8.2a4.2 4.2 0 0 0-6.6-1.1L12 8.7l-1.6-1.6a4.2 4.2 0 0 0-6.6 5.4" />
      <path d="m3 13 3.5-1.5L9 13" />
      <path d="m15 13 2.5-1.5L21 13" />
    </svg>
  );
}
function HomeHeartIcon({ className }: IconProps) {
  // Gold house-with-heart mark for SAP badge.
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m3 10 9-7 9 7" />
      <path d="M5 9.5V21h14V9.5" />
      <path d="M12 17s-3.2-1.8-3.2-4.1c0-1 .8-1.9 1.8-1.9.7 0 1.2.3 1.4.8.2-.5.7-.8 1.4-.8 1 0 1.8.9 1.8 1.9 0 2.3-3.2 4.1-3.2 4.1Z" />
    </svg>
  );
}
function HomeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />
    </svg>
  );
}
function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function ServiceIconSvg({ name, className }: { name: ServiceIcon; className?: string }) {
  switch (name) {
    case "ironing": return <IroningIcon className={className} />;
    case "support": return <SupportIcon className={className} />;
    case "deep": return <DeepCleanIcon className={className} />;
    default: return <CleaningIcon className={className} />;
  }
}
function BenefitIconSvg({ name, className }: { name: BenefitIcon; className?: string }) {
  switch (name) {
    case "products": return <LeafIcon className={className} />;
    case "flexible": return <CalendarIcon className={className} />;
    case "local": return <HeartHandshakeIcon className={className} />;
    default: return <ShieldIcon className={className} />;
  }
}

export default function ReniaHomeContent() {
  const { language, t } = useLanguage();
  const page = reniaHomeCopy[language];
  const home = t.reniaHome;
  const [openService, setOpenService] = useState<number | null>(null);

  const heroImage = "/images/hero-home.jpg"; // hero slot per map
  const serviceItems: LightboxItem[] = page.services.items.map((item) => ({
    src: item.image,
    alt: getImageAlt(item.image, language),
    title: item.title,
  }));
  const lightboxLabels = {
    close: language === "fr" ? "Fermer" : "Close",
    previous: language === "fr" ? "Image précédente" : "Previous image",
    next: language === "fr" ? "Image suivante" : "Next image",
    counter: (current: number, total: number) => `${current} / ${total}`,
  };

  return (
    <main>
      {/* Hero: sage-100 text panel left, photo right, no dark overlay. */}
      <section className="bg-sage-100">
        {/* Mobile: photo on top, then text on sage-100. */}
        <div className="lg:hidden">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-sage-100">
            <Image
              src={heroImage}
              alt={getImageAlt(heroImage, language)}
              fill
              preload
              unoptimized
              sizes="100vw"
              className="object-cover object-[60%_45%]"
            />
          </div>
          <Container className="py-8">
            <div className="h-0.5 w-12 bg-gold-500" aria-hidden="true" />
            <p className="mt-4 font-heading text-[0.8125rem] font-semibold tracking-[0.18em] text-green-700 uppercase">
              {page.hero.titleLead} <span className="text-gold-600">{page.hero.titleAccent}</span>
            </p>
            <h1 className="mt-4 max-w-xl text-balance type-page-title text-green-900">
              {page.hero.description}
            </h1>
            <p className="mt-4 max-w-xl type-body text-ink">{page.hero.support}</p>
            <div className="mt-7">
              <Link href="/contact#quote" className="btn btn-primary w-full justify-center rounded-md sm:w-auto">
                {page.hero.primary}
                <ArrowIcon className="ml-2 h-4 w-4" />
              </Link>
            </div>
            {SHOW_SAP_BADGE ? (
              <div className="mt-6 flex items-center gap-3 text-green-900">
                <HomeHeartIcon className="h-6 w-6 shrink-0 text-gold-600" />
                <span className="type-small font-medium text-ink">{page.hero.sap}</span>
              </div>
            ) : null}
          </Container>
        </div>

        {/* Desktop: text panel left, photo fills right; sage fade blends into photo. */}
        <div className="relative hidden min-h-[440px] lg:block">
          <div className="absolute inset-y-0 right-0 left-[38%]">
            <Image
              src={heroImage}
              alt={getImageAlt(heroImage, language)}
              fill
              preload
              unoptimized
              sizes="62vw"
              className="object-cover object-[45%_45%]"
            />
          </div>
          {/* Fade from sage-100 panel into the photo (no white halo). */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-[38%] w-[180px] bg-[linear-gradient(90deg,#dce8de_0%,rgba(220,232,222,0.72)_35%,rgba(220,232,222,0)_100%)]"
          />
          <Container className="relative z-10 flex min-h-[440px] items-center py-16">
            <div className="max-w-[34rem] pr-8">
              <div className="h-0.5 w-12 bg-gold-500" aria-hidden="true" />
              <p className="mt-4 font-heading text-[0.875rem] font-semibold tracking-[0.18em] text-green-900 uppercase">
                {page.hero.titleLead} <span className="text-gold-600">{page.hero.titleAccent}</span>
              </p>
              <h1 className="mt-5 max-w-[32rem] text-balance type-page-title text-green-900">
                {page.hero.description}
              </h1>
              <p className="mt-5 max-w-[30rem] type-body text-ink">{page.hero.support}</p>
              <div className="mt-8">
                <Link href="/contact#quote" className="btn inline-flex items-center rounded-md bg-green-900 px-7 py-3 font-heading text-[0.9375rem] font-semibold text-white hover:bg-green-700">
                  {page.hero.primary}
                  <ArrowIcon className="ml-2 h-4 w-4" />
                </Link>
              </div>
              {SHOW_SAP_BADGE ? (
                <div className="mt-7 flex items-center gap-3">
                  <HomeHeartIcon className="h-7 w-7 shrink-0 text-gold-600" />
                  <span className="type-small font-medium text-ink">{page.hero.sap}</span>
                </div>
              ) : null}
            </div>
          </Container>
        </div>
      </section>

      {/* Nos services à domicile */}
      <Section id="services" tone="white" className="scroll-mt-24">
        <div className="mx-auto flex max-w-3xl items-center justify-center gap-4 text-center">
          <span aria-hidden="true" className="hidden h-px w-12 bg-gold-500 sm:block" />
          <h2 className="text-balance type-section-title text-green-900">{page.services.title}</h2>
          <span aria-hidden="true" className="hidden h-px w-12 bg-gold-500 sm:block" />
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {page.services.items.map((item, index) => (
            <article key={item.title} className="flex h-full flex-col rounded-lg bg-green-50">
              {/* Photo is a lightbox button; badge/text are not. */}
              <button
                type="button"
                onClick={() => setOpenService(index)}
                className="relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-t-lg bg-sage-100"
                aria-label={(language === "fr" ? "Agrandir l'image : " : "Enlarge image: ") + item.title}
              >
                <Image
                  src={item.image}
                  alt={getImageAlt(item.image, language)}
                  fill
                  unoptimized
                  sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
              </button>
              <div className="relative flex flex-1 flex-col items-center px-5 pb-6 pt-10 text-center">
                <span className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-green-900 text-white ring-4 ring-green-50">
                  <ServiceIconSvg name={item.icon} className="h-6 w-6" />
                </span>
                <h3 className="type-card-title text-ink">{item.title}</h3>
                <p className="mt-2.5 type-body text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Pourquoi choisir RENIA HOME ? */}
      <Section tone="none" spacing="compact" className="bg-green-50">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_auto_minmax(0,2.1fr)] lg:items-center lg:gap-10">
          <div>
            <h2 className="text-balance type-section-title text-green-900">
              <span className="text-green-900">{page.benefits.titleLead} </span>
              <span className="text-gold-600">{page.benefits.titleAccent}</span>
              <span className="mt-2 block text-ink">{language === "fr" ? "Pourquoi nous choisir ?" : "Why choose us?"}</span>
            </h2>
          </div>
          <div aria-hidden="true" className="hidden h-24 w-px bg-gold-500 lg:block" />
          <ul className="grid grid-cols-2 gap-6 xl:grid-cols-4">
            {page.benefits.items.map((item) => (
              <li key={item.label} className="flex flex-col gap-3">
                <span className="flex h-11 w-11 items-center justify-center text-green-700">
                  <BenefitIconSvg name={item.icon} className="h-8 w-8" />
                </span>
                <p className="type-body font-semibold leading-snug text-green-900">{item.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* What our home cleaning includes (kept, restyled). */}
      <Section tone="white">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance type-section-title text-green-900">{home.includedTitle}</h2>
          <p className="mx-auto mt-4 max-w-2xl type-lead text-muted">{home.includedIntro}</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {home.rooms.map((item) => (
            <article key={item.title} className="overflow-hidden rounded-lg bg-cream-50">
              <div className="relative aspect-[4/3] bg-sage-100">
                <Image src={item.image} alt={getImageAlt(item.image, language)} fill unoptimized sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="type-card-title text-ink">{item.title}</h3>
                <p className="mt-2 type-body text-muted">{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        {/* What you can also ask for */}
        <div className="mt-12 rounded-lg bg-green-50 p-6 sm:p-8">
          <h3 className="type-card-title text-green-900">{language === "fr" ? "Ce que vous pouvez nous demander en plus" : "What you can also ask for"}</h3>
          <ul className="mt-4 space-y-2 type-body text-ink">
            <li>• {language === "fr" ? "Repassage" : "Ironing"}</li>
            <li>• {language === "fr" ? "Produits d'entretien écologiques, proposés en option" : "Eco-friendly cleaning products, offered as an option"}</li>
            <li>• {language === "fr" ? "Une demande particulière, à préciser dans votre devis" : "A special request, to be specified in your quote"}</li>
          </ul>
        </div>
      </Section>

      {/* Deep clean and ironing (kept, restyled). */}
      <Section tone="cream">
        <div className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-lg bg-white p-6 sm:p-8">
            <p className="eyebrow">{language === "fr" ? "Grand nettoyage" : "Deep clean"}</p>
            <h2 className="mt-3 type-section-title text-green-900">{home.deepTitle}</h2>
            <p className="mt-4 type-body text-muted">{home.deepBody}</p>
            <ul className="mt-5 space-y-2 type-body text-ink">
              <li>• {language === "fr" ? "Un nettoyage plus approfondi adapté à votre logement ; les zones peu accessibles lors d'un entretien courant ; une prestation chiffrée à part, après échange avec vous." : "A more thorough clean adapted to your home; areas that are hard to reach during routine cleaning; a priced service, quoted separately after a conversation with you."}</li>
            </ul>
            <p className="mt-5 type-small text-muted">{""}</p>
          </article>
          <article className="rounded-lg bg-white p-6 sm:p-8">
            <p className="eyebrow">{language === "fr" ? "Repassage" : "Ironing"}</p>
            <h2 className="mt-3 type-section-title text-green-900">{home.ironTitle}</h2>
            <p className="mt-4 type-body text-muted">
              {language === "fr"
                ? "Votre linge repassé avec soin, chez vous. Ajoutez le repassage à votre ménage en cochant la case dans votre demande de devis, et précisez la quantité approximative dans les commentaires."
                : "Your laundry ironed with care, at your home. Add ironing to your cleaning by ticking the box in your quote request, and give the approximate amount in the comments."}
            </p>
            <p className="mt-5 type-body text-ink">{home.extrasBody}</p>
          </article>
        </div>
      </Section>

      {/* FAQ (kept, restyled). */}
      <Section tone="white">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-balance type-section-title text-green-900 text-center">{home.faqTitle}</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {[...home.faqs, {
              question: language === "fr" ? "Dans quelles communes intervenez-vous ?" : "Which towns do you cover?",
              answer: language === "fr"
                ? "Nous intervenons dans les Yvelines, notamment à Ablis, Rambouillet, Versailles et Saint-Quentin-en-Yvelines. Votre commune n'est pas citée ? Demandez-nous, nous étudions chaque situation."
                : "We work in the Yvelines, notably Ablis, Rambouillet, Versailles and Saint-Quentin-en-Yvelines. Your town is not named? Ask us, we look at every situation.",
            }].map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-ink">
                  <span>{item.question}</span>
                  <span aria-hidden="true" className="shrink-0 text-gold-600 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 type-body text-muted pr-8">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* Final green call to action. */}
      <Section tone="white" spacing="compact">
        <div className="relative overflow-hidden rounded-2xl bg-green-900 px-6 py-9 text-white sm:px-10 sm:py-11 lg:px-14">
          <svg aria-hidden="true" viewBox="0 0 220 220" fill="none" className="pointer-events-none absolute -right-10 top-1/2 hidden h-[150%] w-64 -translate-y-1/2 text-gold-500 opacity-30 sm:block">
            <path d="M15 210C15 125 80 45 205 25" stroke="currentColor" strokeWidth="2" />
            <path d="M55 210C55 140 110 80 205 65" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/25">
              <HomeIcon className="h-7 w-7" />
            </span>
            <div className="max-w-2xl">
              <h2 className="text-balance type-section-title text-white">{page.cta.title}</h2>
              <p className="mt-2 type-body text-white/90">{page.cta.text}</p>
            </div>
            <Link href="/contact#quote" className="btn inline-flex items-center justify-center rounded-md bg-gold-500 px-7 py-3 font-heading text-[0.9375rem] font-semibold text-green-900 hover:bg-gold-600 lg:ml-auto">
              {page.cta.button}
              <ArrowIcon className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </Section>

      {openService !== null ? (
        <ImageLightbox
          items={serviceItems}
          index={openService}
          labels={lightboxLabels}
          onClose={() => setOpenService(null)}
          onIndexChange={setOpenService}
        />
      ) : null}
    </main>
  );
}


