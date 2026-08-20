import { useTranslations } from "next-intl";
import SectionReveal from "@/components/ui/SectionReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

export default function VisionSection() {
  const t = useTranslations("vision");
  const stops = [t("tlStart"), t("tlNow"), t("tlFuture")];

  return (
    <section
      id="vision"
      data-section="vision"
      className="scroll-mt-24 bg-white py-16 px-5 md:py-24 md:px-6 lg:py-32"
    >
      <SectionReveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <EyebrowLabel centered>{t("eyebrow")}</EyebrowLabel>
        <h2 className="text-[clamp(24px,6vw,32px)] font-extrabold text-(--ink) lg:text-4xl">
          {t("title")}
        </h2>
        <p className="text-[15px] leading-relaxed text-(--ink-2) md:text-base">{t("body")}</p>

        <div className="mt-8 flex w-full max-w-sm items-center justify-between">
          {stops.map((stop, i) => (
            <div key={stop} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full md:h-3 md:w-3"
                  style={{ background: i === 1 ? "var(--teal)" : "var(--border)" }}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold uppercase tracking-wide text-(--gray)">
                  {stop}
                </span>
              </div>
              {i < stops.length - 1 && (
                <span
                  className="mx-2 h-px w-12 md:w-auto md:flex-1"
                  style={{ background: "var(--border)" }}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
