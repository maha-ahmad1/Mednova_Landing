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
    <footer className="bg-(--ink) py-14 text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 text-center md:flex-row md:justify-between md:text-start">
        <Image
          src="/images/logo.png"
          alt="مدنوڤا"
          width={120}
          height={40}
          className="object-contain"
          style={{ filter: "brightness(0) invert(1)", opacity: 0.65 }}
        />

        <nav className="flex flex-wrap items-center justify-center gap-6">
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
