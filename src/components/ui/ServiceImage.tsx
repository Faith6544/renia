"use client";

import Image from "next/image";

import { useLanguage } from "@/context/LanguageContext";

type ServiceImageProps = {
  /** Public path of the image, e.g. /images/home-card.png */
  src: string;
  alt: string;
  /** Human-readable title used in the lightbox caption and button label. */
  title: string;
  /** Position of this image inside the shared lightbox list. */
  index: number;
  onOpen: (index: number) => void;
  sizes: string;
  quality?: number;
  preload?: boolean;
  /** Extra classes for the clickable frame (positioning, aspect ratio, radius). */
  className?: string;
  /** Extra classes for the <Image> itself (object-fit / focal point). */
  imageClassName?: string;
};

/**
 * A service photo that opens the shared lightbox. Only the photo is
 * interactive - surrounding text and card content stay normal page content.
 */
export default function ServiceImage({
  src,
  alt,
  title,
  index,
  onOpen,
  sizes,
  quality = 90,
  preload = false,
  className = "",
  imageClassName = "object-cover",
}: ServiceImageProps) {
  const { language } = useLanguage();
  const label =
    language === "fr"
      ? `Agrandir l’image : ${title}`
      : `Enlarge image: ${title}`;

  return (
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={label}
      className={`group block h-full w-full cursor-zoom-in overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={quality}
        preload={preload}
        className={`${imageClassName} brightness-[1.04] saturate-[1.01]`}
      />

      {/* Zoom affordance: always visible on touch, hover/focus on pointer devices. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-green-deep/70 text-white shadow-sm backdrop-blur-[2px] transition-opacity duration-200 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5M11 8v6M8 11h6" />
        </svg>
      </span>
    </button>
  );
}
