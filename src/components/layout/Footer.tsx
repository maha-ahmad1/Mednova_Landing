import Image from "next/image";
import { getTranslations } from "next-intl/server";

const FOOTER_LINKS = [
  { href: "#who-we-are", key: "who" },
  { href: "#ecosystem-journey", key: "ecosystem" },
  { href: "#smart-glove", key: "glove" },
  { href: "#trust", key: "trust" },
] as const;

export default async function Footer() {
  const t = await getTranslations("footer");

  return (
    <footer className="bg-(--ink) py-10 text-white md:py-12 lg:py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center md:gap-8 md:px-6 lg:flex-row lg:justify-between lg:text-start">
        <Image
          src="/images/logo.png"
          alt="مدنوڤا"
          width={120}
          height={40}
          className="mx-auto object-contain lg:mx-0"
          style={{ filter: "brightness(0) invert(1)", opacity: 0.65 }}
        />

        <nav className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-sm text-white/70 transition-colors hover:text-white"
            >
              {t(`links.${link.key}`)}
            </a>
          ))}
        </nav>
      </div>

      <p className="mt-10 text-center text-xs text-white/50">{t("copy")}</p>
    </footer>
  );
}
