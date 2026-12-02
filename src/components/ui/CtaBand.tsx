import Link from "next/link";

import Section from "@/components/ui/Section";

type CtaBandProps = {
  eyebrow: string;
  title: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export default function CtaBand({
  eyebrow,
  title,
  text,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CtaBandProps) {
  return (
    <Section tone="cream" spacing="compact">
      {/* Box-less variant: no card, border or shadow — just text and buttons. */}
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-green-main sm:text-sm">
            {eyebrow}
          </p>
          <h2 className="mt-6 max-w-2xl text-balance font-serif text-[clamp(2rem,4.4vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.02em] text-ink">
            {title}
          </h2>
          <p className="mt-6 max-w-2xl text-base font-semibold leading-relaxed text-ink">
            {text}
          </p>
        </div>

        <div className="flex shrink-0 flex-col items-start gap-4 md:items-end">
          <Link href={primaryHref} className="btn btn-gold">
            {primaryLabel}
          </Link>

          {secondaryLabel && secondaryHref ? (
            <Link href={secondaryHref} className="pill-link">
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
