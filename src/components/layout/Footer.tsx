"use client";

import Image from "next/image";
import Link from "next/link";
import { useSyncExternalStore } from "react";

import Container from "@/components/ui/Container";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

const subscribeToNothing = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export default function Footer() {
  const { t, language } = useLanguage();
  const year = useSyncExternalStore(
    subscribeToNothing,
    getClientYear,
    getServerYear,
  );

  return (
    <footer className="site-footer">
      <Container className="footer-grid">
        <div className="footer-brand">
          <Link href="/" className="footer-logo" aria-label={t.nav.brandHome}>
            <Image
              src="/images/logo-footer.png"
              alt={getImageAlt("/images/logo-footer.png", language)}
              height={280}
              width={980}
              unoptimized
              className="h-10 w-auto sm:h-11 lg:h-12"
            />
          </Link>
          <p className="footer-blurb">{t.footer.blurb}</p>
        </div>

        <nav className="footer-column" aria-label={t.footer.companyTitle}>
          <h3>{t.footer.companyTitle}</h3>
          <Link href="/renia-home">{t.footer.home}</Link>
          <Link href="/renia-pro">{t.footer.pro}</Link>
          <Link href="/gallery">{t.footer.gallery}</Link>
          <Link href="/about">{t.footer.about}</Link>
          <Link href="/#why">{t.footer.commitments}</Link>
          <Link href="/contact">{t.footer.contact}</Link>
        </nav>

        <nav className="footer-column" aria-label={t.footer.legalTitle}>
          <h3>{t.footer.legalTitle}</h3>
          <Link href="/mentions-legales">{t.footer.legalNotice}</Link>
          <Link href="/politique-de-confidentialite">{t.footer.privacy}</Link>
          <Link href="/politique-de-confidentialite#cookies">
            {t.footer.cookies}
          </Link>
          <Link href="/cgv">{t.footer.terms}</Link>
        </nav>

        <div className="footer-qr">
          <div className="footer-qr-frame">
            <Image
              src="/images/qrcode.png"
              alt={getImageAlt("/images/qrcode.png", language)}
              width={900}
              height={1200}
              unoptimized
              className="h-24 w-24 object-contain"
            />
          </div>
          <p>{t.footer.qrLabel}</p>
        </div>
      </Container>

      <Container className="footer-bottom">
        <p>
          © {year} Renia Services. {t.footer.rights}
        </p>
        <p className="footer-signature">{t.footer.signature}</p>
      </Container>
    </footer>
  );
}
