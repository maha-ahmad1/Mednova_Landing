"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import RingMotif from "@/components/ui/RingMotif";
import Image from "next/image";
const NAV_LINKS = [
  { href: "#who-we-are", key: "whoWeAre" },
  { href: "#ecosystem-journey", key: "ecosystem" },
  { href: "#smart-glove", key: "smartGlove" },
  { href: "#trust", key: "trust" },
] as const;

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const nextLocale = locale === "ar" ? "en" : "ar";

  return (
    <header className="sticky top-0 z-50 w-full border-b border-(--border) bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#hero" className="flex items-center gap-2">
          {/* <RingMotif size={34} variant="full" /> */}
          {/* <span className="text-lg font-extrabold text-(--ink)">MedNova</span> */}
          <Image src="/images/logo.png" alt="MedNova" width={80} height={10} />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm font-medium text-(--ink-2) transition-colors hover:text-(--teal)"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => router.replace(pathname, { locale: nextLocale })}
            className="hidden text-xs font-semibold uppercase tracking-wide text-(--gray) transition-colors hover:text-(--teal) sm:inline-block"
          >
            {nextLocale === "ar" ? "العربية" : "English"}
          </button>
          <a
            href="https://mednovacare.com/ar/specialists"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-animate-nav rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02]"
            style={{ background: "var(--grad-brand)" }}
          >
            {t("bookCta")}
          </a>
        </div>
      </div>
    </header>
  );
}
