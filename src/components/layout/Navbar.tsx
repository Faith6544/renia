"use client";
import Container from "@/components/ui/Container";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getImageAlt } from "@/lib/imageAlts";

function NavLink({
  href,
  label,
  pathname,
  onClick,
}: {
  href: string;
  label: string;
  pathname: string;
  onClick?: () => void;
}) {
  const active = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <Link
      href={href}
      onClick={onClick}
      className={`nav-link ${active ? "nav-link-active" : ""}`}
      aria-current={active ? "page" : undefined}
    >
      {label}
    </Link>
  );
}

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
      <path d="M8 14h.01M12 14h.01M16 14h.01M8 17h.01M12 17h.01" />
    </svg>
  );
}

function QuoteButton({
  label,
  className = "",
  onClick,
}: {
  label: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/contact#quote"
      className={`btn btn-sm nav-quote bg-renia-green text-white hover:bg-renia-green-soft ${className}`}
      onClick={onClick}
    >
      <CalendarIcon className="h-4 w-4" />
      {label}
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  // Remount the inner navbar when the route changes. That resets the menu
  // state without a setState-in-effect, and keeps the menu from surviving
  // navigation (including back/forward).
  return <NavbarContent key={pathname} pathname={pathname} />;
}

function NavbarContent({ pathname }: { pathname: string }) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const current = language;
  const links = t.nav;

  return (
    <header className="site-header">
      <Container className="site-header-inner">
        <Link href="/" className="brand" aria-label="Renia Services — Accueil">
          <span className="brand-mark">
            {/* Replace /public/images/logo.png to change the logo everywhere. */}
            <Image
              src="/images/logo.png"
              alt={getImageAlt("/images/logo.png", language)}
              height={40}
              width={40}
              className="h-10 w-auto object-contain"
              preload
            />
          </span>
          <span className="brand-name">
            RENIA<span>SERVICES</span>
          </span>
        </Link>

        <nav
          id="site-nav"
          className={`site-nav ${menuOpen ? "site-nav-open" : ""}`}
          aria-label="Navigation principale"
        >
          <NavLink href="/" label={links.home} pathname={pathname} onClick={() => setMenuOpen(false)} />
          <NavLink href="/renia-home" label={links.reniaHome} pathname={pathname} onClick={() => setMenuOpen(false)} />
          <NavLink href="/renia-pro" label={links.reniaPro} pathname={pathname} onClick={() => setMenuOpen(false)} />
          <NavLink href="/about" label={links.about} pathname={pathname} onClick={() => setMenuOpen(false)} />
          <NavLink href="/#why" label={links.commitments} pathname={pathname} onClick={() => setMenuOpen(false)} />
          <NavLink href="/contact" label={links.contact} pathname={pathname} onClick={() => setMenuOpen(false)} />
          <div className="language-switch self-start lg:ml-2 lg:self-auto" role="group" aria-label="Langue">
            <button
              type="button"
              className={current === "fr" ? "active" : ""}
              onClick={() => setLanguage("fr")}
              aria-pressed={current === "fr"}
            >
              FR
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              className={current === "en" ? "active" : ""}
              onClick={() => setLanguage("en")}
              aria-pressed={current === "en"}
            >
              EN
            </button>
          </div>
          <QuoteButton
            label={links.quote}
            className="lg:hidden"
            onClick={() => setMenuOpen(false)}
          />
        </nav>

        <div className="header-actions">
          <QuoteButton label={links.quote} className="hidden lg:inline-flex" />
          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="site-nav"
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </Container>
    </header>
  );
}
