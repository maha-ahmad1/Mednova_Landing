import { useTranslations } from "next-intl";
import SectionReveal from "@/components/ui/SectionReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

export default function VisionSection() {
  const t = useTranslations("vision");
  const stops = [t("tlStart"), t("tlNow"), t("tlFuture")];

  return (
    <section id="vision" data-section="vision" className="scroll-mt-24 bg-white py-32">
      <SectionReveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <EyebrowLabel centered>{t("eyebrow")}</EyebrowLabel>
        <h2 className="text-3xl font-extrabold text-(--ink) sm:text-4xl">{t("title")}</h2>
        <p className="text-base leading-relaxed text-(--ink-2)">{t("body")}</p>

        <div className="mt-8 flex w-full max-w-sm items-center justify-between">
          {stops.map((stop, i) => (
            <div key={stop} className="flex flex-1 items-center">
              <div className="flex flex-col items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ background: i === 1 ? "var(--teal)" : "var(--border)" }}
                  aria-hidden="true"
                />
                <span className="text-xs font-semibold uppercase tracking-wide text-(--gray)">
                  {stop}
                </span>
              </div>
              {i < stops.length - 1 && (
                <span
                  className="mx-2 h-px flex-1"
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
