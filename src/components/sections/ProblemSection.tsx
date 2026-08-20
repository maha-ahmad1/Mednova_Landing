import { useTranslations } from "next-intl";
import SectionReveal from "@/components/ui/SectionReveal";

export default function ProblemSection() {
  const t = useTranslations("problem");
  const tags = [t("tag1"), t("tag2"), t("tag3")];

  return (
    <section
      id="problem"
      data-section="problem"
      className="scroll-mt-24 bg-(--ink) py-14 px-5 md:py-16 md:px-8 lg:py-20 lg:px-10"
    >
      <SectionReveal className="mx-auto flex max-w-[680px] flex-col items-center gap-6 text-center">
        <h2 className="text-[clamp(22px,6vw,28px)] font-extrabold text-white lg:text-4xl">{t("title")}</h2>
        <p className="text-base leading-relaxed text-white/60">{t("body")}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border px-4 py-2 text-sm font-medium text-(--teal-light)"
              style={{ borderColor: "var(--teal)" }}
            >
              {tag}
            </span>
          ))}
        </div>
      </SectionReveal>
    </section>
  );
}
