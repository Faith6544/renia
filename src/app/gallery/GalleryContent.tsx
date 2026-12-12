"use client";

import GalleryGrid from "@/components/gallery/GalleryGrid";
import GalleryHero from "@/components/gallery/GalleryHero";
import CtaBand from "@/components/ui/CtaBand";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/context/LanguageContext";
import type { ReactNode } from "react";

function HomeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10Z" />
    </svg>
  );
}

function BuildingIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d="M4 21V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v17" />
      <path d="M15 9h4a1 1 0 0 1 1 1v11" />
      <path d="M2 21h20" />
      <path d="M8 7h3M8 11h3M8 15h3M18 13h.01M18 17h.01" />
    </svg>
  );
}

function MediaIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M8 6l1.5-2h5L16 6" />
      <path d="m11 10.5 4 2.5-4 2.5v-5Z" />
    </svg>
  );
}

type CategoryCard = {
  title: string;
  body: string;
  icon: ReactNode;
};

export default function GalleryContent() {
  const { t } = useLanguage();
  const gallery = t.gallery;

  const categories: CategoryCard[] = [
    {
      title: gallery.categoryHomeTitle,
      body: gallery.categoryHomeBody,
      icon: <HomeIcon />,
    },
    {
      title: gallery.categoryProTitle,
      body: gallery.categoryProBody,
      icon: <BuildingIcon />,
    },
    {
      title: gallery.categoryMediaTitle,
      body: gallery.categoryMediaBody,
      icon: <MediaIcon />,
    },
  ];

  return (
    <main>
      <GalleryHero />

      <Section id="collection" tone="cream" className="scroll-mt-24">
        <SectionHeading
          eyebrow={gallery.collectionEyebrow}
          title={gallery.collectionTitle}
          intro={gallery.collectionIntro}
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {categories.map((category) => (
            <article
              key={category.title}
              className="flex h-full flex-col rounded-xl border border-line bg-white p-6 sm:p-7"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-green-main/10 text-green-main">
                {category.icon}
              </span>
              <h3 className="mt-5 font-heading text-lg font-bold text-ink">
                {category.title}
              </h3>
              <p className="mt-2 type-body text-muted">{category.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 lg:mt-16">
          <GalleryGrid />
        </div>

        <div className="mt-10 flex items-start gap-4 rounded-xl border border-green-main/15 bg-white p-6 sm:p-7">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-main text-white">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="m5 12 4 4L19 6" />
            </svg>
          </span>
          <div>
            <p className="type-card-title text-ink">{gallery.verifiedTitle}</p>
            <p className="mt-2 type-body text-muted">{gallery.verifiedBody}</p>
          </div>
        </div>
      </Section>

      <CtaBand
        eyebrow={gallery.ctaEyebrow}
        title={gallery.ctaTitle}
        text={gallery.ctaText}
        primaryLabel={gallery.cta}
        primaryHref="/contact#quote"
      />
    </main>
  );
}
