"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import Accordion from "@/components/ui/Accordion";
import CtaBand from "@/components/ui/CtaBand";
import ImageLightbox, { type LightboxItem } from "@/components/ui/ImageLightbox";
import PageHero from "@/components/ui/PageHero";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

export default function ReniaHomeContent() {
  const { t, language } = useLanguage();
  const page = t.reniaHome;

  // Which lightbox group is open, and which image index.
  const [openGroup, setOpenGroup] = useState<"rooms" | "extras" | null>(null);
  const [openIndex, setOpenIndex] = useState(0);

  // Items for each section.
  const roomItems: LightboxItem[] = page.rooms.map((room) => ({
    src: room.image,
    alt: getImageAlt(room.image, language),
    title: room.title,
  }));

  const extraItems: LightboxItem[] = [
    { src: page.deepImage, alt: getImageAlt(page.deepImage, language), title: page.deepTitle },
    { src: page.ironImage, alt: getImageAlt(page.ironImage, language), title: page.ironTitle },
  ];

  const activeItems = openGroup === "rooms" ? roomItems : openGroup === "extras" ? extraItems : [];
  const isFr = language === "fr";

  // Labels for the viewer controls.
  const labels = {
    close: isFr ? "Fermer" : "Close",
    previous: isFr ? "Image précédente" : "Previous image",
    next: isFr ? "Image suivante" : "Next image",
    counter: (current: number, total: number) => `${current} / ${total}`,
  };

  function openLabel(title: string) {
    return isFr ? `Agrandir l'image : ${title}` : `Enlarge image: ${title}`;
  }

  return (
    <main>
      {/* Hero – /public/images/hero-home.jpg. */}
      <PageHero
        image="/images/hero-home.jpg"
        imageClassName="object-[45%_45%]"
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        primary={{ label: page.heroPrimary, href: "/contact#quote" }}
        secondary={{ label: page.heroSecondary, href: "#included" }}
      />

      {/* Room by room – image-led cards */}
      <Section id="included" tone="white" className="scroll-mt-28">
        <SectionHeading
          eyebrow={page.includedEyebrow}
          title={page.includedTitle}
          intro={page.includedIntro}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {page.rooms.map((room, index) => (
            <article key={room.title} className="card-soft card-lift overflow-hidden">
              {/* Clickable picture (opens lightbox). */}
              <button
                type="button"
                className="photo-frame aspect-[16/10] block w-full cursor-zoom-in"
                onClick={() => {
                  setOpenGroup("rooms");
                  setOpenIndex(index);
                }}
                aria-label={openLabel(room.title)}
              >
                <Image
                  src={room.image}
                  alt={getImageAlt(room.image, language)}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw"
                  className="object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-green-main">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </button>
              <div className="p-7">
                <h3 className="type-card-title">{room.title}</h3>
                <p className="mt-3 type-body text-muted">
                  {room.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Deep clean & ironing – image-led */}
      <Section tone="green">
        <SectionHeading eyebrow={page.extrasEyebrow} title={page.extrasTitle} />

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          <article className="card-soft card-lift overflow-hidden">
            {/* Clickable picture (opens lightbox). */}
            <button
              type="button"
              className="photo-frame aspect-[16/9] block w-full cursor-zoom-in"
              onClick={() => {
                setOpenGroup("extras");
                setOpenIndex(0);
              }}
              aria-label={openLabel(page.deepTitle)}
            >
              <Image
                src={page.deepImage}
                alt={getImageAlt(page.deepImage, language)}
                fill
                unoptimized
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </button>
            <div className="p-8 sm:p-10">
              <span className="tag">{page.extrasTitle}</span>
              <h3 className="mt-5 type-card-title">
                {page.deepTitle}
              </h3>
              <p className="mt-4 type-body text-muted">
                {page.deepBody}
              </p>
              <Link href="/contact#quote" className="btn btn-dark mt-7">
                {page.heroPrimary}
              </Link>
            </div>
          </article>

          <article className="card-soft card-lift overflow-hidden">
            {/* Clickable picture (opens lightbox). */}
            <button
              type="button"
              className="photo-frame aspect-[16/9] block w-full cursor-zoom-in"
              onClick={() => {
                setOpenGroup("extras");
                setOpenIndex(1);
              }}
              aria-label={openLabel(page.ironTitle)}
            >
              <Image
                src={page.ironImage}
                alt={getImageAlt(page.ironImage, language)}
                fill
                unoptimized
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </button>
            <div className="p-8 sm:p-10">
              <span className="tag">{page.extrasTitleAddition}</span>
              <h3 className="mt-5 type-card-title">
                {page.ironTitle}
              </h3>
              <p className="mt-4 type-body text-muted">
                {page.ironBody}
              </p>
              <p className="mt-5 type-body text-muted">
                {page.extrasBody}
              </p>
            </div>
          </article>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="white">
        <SectionHeading eyebrow={page.faqEyebrow} title={page.faqTitle} />

        <div className="mx-auto mt-12 max-w-3xl">
          <Accordion items={page.faqs} />
        </div>

        <div className="mt-8 flex justify-center">
          <Link href="/contact#quote" className="btn btn-dark">
            {page.heroPrimary}
          </Link>
        </div>
      </Section>

      <CtaBand
        eyebrow={page.ctaEyebrow}
        title={page.ctaTitle}
        text={page.ctaText}
        primaryLabel={page.cta}
        primaryHref="/contact#quote"
        secondaryLabel={t.footer.contact}
        secondaryHref="/contact"
      />

      {/* Lightbox for the open section. */}
      {openGroup ? (
        <ImageLightbox
          items={activeItems}
          index={openIndex}
          labels={labels}
          onClose={() => setOpenGroup(null)}
          onIndexChange={setOpenIndex}
        />
      ) : null}
    </main>
  );
}
