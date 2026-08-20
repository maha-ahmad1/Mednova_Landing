import Image from "next/image";
import { useTranslations } from "next-intl";
import RingMotif from "@/components/ui/RingMotif";
import { ScrollCue } from "@/components/ui/ScrollCue";

export default function HeroSection() {
  const t = useTranslations("hero");

  return (
    <section
      id="hero"
      data-section="hero"
      className="relative flex min-h-0 items-center overflow-hidden bg-white lg:min-h-screen"
    >
      <div
        className="pointer-events-none absolute start-1/2 top-1/2 hidden h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-20 animate-[slowRotate_60s_linear_infinite] sm:block"
        aria-hidden="true"
      >
        <RingMotif size={900} variant="partial" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 pt-16 pb-10 md:px-6 md:py-24 lg:grid-cols-2 lg:py-32">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center rounded-full bg-(--teal-pale) px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-(--teal-deep)">
            {t("eyebrow")}
          </span>
          <h1 className="text-[clamp(36px,9vw,44px)] font-extrabold leading-tight text-(--ink) md:text-[clamp(40px,6vw,52px)] lg:text-6xl">
            {t("h1Line1")} <span className="text-(--teal)">{t("h1Accent")}</span>{" "}
            {t("h1Line3")}
          </h1>
          <p className="max-w-md text-base text-(--ink-2) md:text-lg">{t("sub")}</p>
          <div className="flex flex-col items-stretch gap-4 pt-2 md:flex-row md:items-center">
            <a
              href="#who-we-are"
              className="btn-animate-primary inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02] md:w-auto"
              style={{ background: "var(--grad-brand)" }}
            >
              {t("ctaPrimary")}
            </a>
            <a
              href="https://mednovacare.com/ar/specialists"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-animate-ghost inline-flex w-full items-center justify-center rounded-full border border-(--border) px-6 py-3 text-sm font-semibold text-(--ink) transition-colors hover:border-(--teal) md:w-auto"
            >
              {t("ctaSecondary")}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-4/3 h-[60vw] w-full overflow-hidden rounded-3xl bg-(--surface) md:h-[50vw] lg:aspect-4/5 lg:h-auto">
            <Image
              src="/images/hero-session.png"
              alt=""
              fill
              priority
              sizes="(min-width: 768px) 480px, 90vw"
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-6 end-6 hidden rounded-2xl bg-white p-4 shadow-xl sm:flex sm:flex-col">
            <p className="text-sm font-semibold text-(--ink)">{t("tagLine1")}</p>
            <p className="text-sm font-semibold text-(--teal)">{t("tagLine2")}</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 start-1/2 z-10 hidden -translate-x-1/2 sm:block">
        <ScrollCue />
      </div>
    </section>
  );
}
