"use client";

import Image from "next/image";
import Link from "next/link";

import { useLanguage } from "@/context/LanguageContext";
import { useGalleryMedia } from "@/hooks/useGalleryMedia";
import { getImageAlt } from "@/lib/imageAlts";

type RecentMediaStripProps = {
  limit?: number;
  className?: string;
};

export default function RecentMediaStrip({
  limit = 4,
  className = "",
}: RecentMediaStripProps) {
  const { language } = useLanguage();
  const { media, loading } = useGalleryMedia(limit);

  return (
    <div
      className={`grid grid-cols-2 gap-3 sm:grid-cols-4 ${className}`}
      aria-busy={loading}
    >
      {media.map((item) => (
        <Link
          key={item.path}
          href="/gallery"
          aria-label={item.name}
          className="group relative z-10 aspect-[4/3] cursor-pointer overflow-hidden rounded-lg bg-green-light transition-colors duration-200"
        >
          {/* Replace the files in /public/images/ to change these photos. */}
          <Image
            src={item.url}
            alt={getImageAlt(item.url, language, item.name)}
            fill
            unoptimized
            sizes="(min-width: 640px) 25vw, 50vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-green-light via-transparent to-transparent" />

          {item.kind === "video" ? (
            <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-green-main text-cream">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="ml-0.5 h-4 w-4 fill-current"
                >
                  <path d="M8 5.5v13l10-6.5-10-6.5Z" />
                </svg>
              </span>
            </span>
          ) : null}

          <span className="font-heading pointer-events-none absolute bottom-2 right-2 text-sm font-semibold uppercase tracking-[0.18em] text-white">
            {item.kind === "video" ? "▶" : "◎"}
          </span>
        </Link>
      ))}
    </div>
  );
}
