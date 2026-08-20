"use client";

import { useTranslations } from "next-intl";
import { useJourneyReveal } from "@/hooks/useJourneyReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

interface Stage {
  num: string;
  title: string;
  desc: string;
}

export default function EcosystemJourney() {
  const t = useTranslations("journey");
  const ref = useJourneyReveal();
  const stages = t.raw("stages") as Stage[];

  return (
    <section
      id="ecosystem-journey"
      data-section="ecosystem-journey"
      className="scroll-mt-24 relative overflow-hidden bg-white py-16 md:py-24"
      style={{
        backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <EyebrowLabel centered>{t("eyebrow")}</EyebrowLabel>
          <h2 className="mt-4 text-3xl font-extrabold text-(--ink) sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-base text-(--ink-2)">{t("sub")}</p>
        </div>

        <div ref={ref} className="relative mt-16 grid grid-cols-2 gap-10 lg:grid-cols-4">
          <div
            className="absolute top-6 hidden h-px w-full lg:block"
            style={{ background: "var(--border)" }}
            aria-hidden="true"
          />
          {stages.map((stage) => (
            <div
              key={stage.num}
              className="journey-stage relative flex flex-col items-center text-center"
            >
              <div
                className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white md:h-12 md:w-12 lg:h-14 lg:w-14"
                style={{ background: "var(--grad-brand)" }}
              >
                {stage.num}
              </div>
              <h3 className="mt-4 text-lg font-bold text-(--ink)">{stage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-(--ink-2)">{stage.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <a
            href="#final-cta"
            className="btn-animate-ghost inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform hover:scale-[1.02] sm:w-auto"
            style={{ background: "var(--grad-brand)" }}
          >
            {t("cta")}
          </a>
        </div>
      </div>
    </section>
  );
}
