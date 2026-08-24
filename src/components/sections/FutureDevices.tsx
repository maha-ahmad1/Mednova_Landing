import { useTranslations } from "next-intl";
import SectionReveal from "@/components/ui/SectionReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

export default function FutureDevices() {
  const t = useTranslations("future");

  return (
    <section
      id="future-devices"
      data-section="future-devices"
      className="scroll-mt-24 bg-(--off) py-12 px-5 md:py-24 md:px-6"
    >
      <SectionReveal className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        {/* <div className="flex items-center gap-6" aria-hidden="true">
          <span
            className="h-11 w-11 rounded-full border-2 md:h-14 md:w-14"
            style={{ borderColor: "rgba(50, 168, 141, 0.25)" }}
          />
          <span
            className="h-9.5 w-9.5 rotate-45 border-2 md:h-12 md:w-12"
            style={{ borderColor: "rgba(50, 168, 141, 0.25)" }}
          />
          <span
            className="h-11 w-11 rounded-2xl border-2 md:h-14 md:w-14"
            style={{ borderColor: "rgba(50, 168, 141, 0.25)" }}
          />
        </div> */}
        <EyebrowLabel centered>{t("eyebrow")}</EyebrowLabel>
        <h2 className="text-[22px] font-extrabold text-(--ink) md:text-3xl lg:text-4xl">{t("title")}</h2>
        <p className="text-[15px] leading-relaxed text-(--ink-2) md:text-base">{t("body")}</p>
        <span className="mt-2 inline-flex items-center rounded-full bg-(--teal-pale) px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-(--teal-deep)">
          {t("soon")}
        </span>
      </SectionReveal>
    </section>
  );
}
