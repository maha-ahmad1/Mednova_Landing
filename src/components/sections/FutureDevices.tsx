import { useTranslations } from "next-intl";
import SectionReveal from "@/components/ui/SectionReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

export default function FutureDevices() {
  const t = useTranslations("future");

  return (
    <section
      id="future-devices"
      data-section="future-devices"
      className="scroll-mt-24 bg-(--off) py-24"
    >
      <SectionReveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
        <div className="flex items-center gap-6" aria-hidden="true">
          <span
            className="h-14 w-14 rounded-full border-2"
            style={{ borderColor: "rgba(50, 168, 141, 0.25)" }}
          />
          <span
            className="h-12 w-12 rotate-45 border-2"
            style={{ borderColor: "rgba(50, 168, 141, 0.25)" }}
          />
          <span
            className="h-14 w-14 rounded-2xl border-2"
            style={{ borderColor: "rgba(50, 168, 141, 0.25)" }}
          />
        </div>
        <EyebrowLabel centered>{t("eyebrow")}</EyebrowLabel>
        <h2 className="text-3xl font-extrabold text-(--ink) sm:text-4xl">{t("title")}</h2>
        <p className="text-base leading-relaxed text-(--ink-2)">{t("body")}</p>
        <span className="mt-2 inline-flex items-center rounded-full bg-(--teal-pale) px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-(--teal-deep)">
          {t("soon")}
        </span>
      </SectionReveal>
    </section>
  );
}
