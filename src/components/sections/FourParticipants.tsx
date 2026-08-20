import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

interface Participant {
  num: string;
  title: string;
  q: string;
  link: string;
}

export default function FourParticipants() {
  const t = useTranslations("participants");
  const items = t.raw("items") as Participant[];

  return (
    <section
      id="four-participants"
      data-section="four-participants"
      className="scroll-mt-24 bg-(--surface) py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <EyebrowLabel centered>{t("eyebrow")}</EyebrowLabel>
          <h2 className="mt-4 text-3xl font-extrabold text-(--ink) sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-4 text-base text-(--ink-2)">{t("sub")}</p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <SectionReveal
              key={item.num}
              delay={(i % 4) as 0 | 1 | 2 | 3}
              className={`group relative overflow-hidden rounded-2xl bg-white px-6 py-10 shadow-sm lg:py-6 ${
                i === 0 ? "" : "border-t border-(--border) md:border-t-0"
              }`}
            >
              <span
                className="absolute inset-x-0 top-0 h-1 scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ background: "var(--grad-brand)" }}
                aria-hidden="true"
              />
              <span
                className="pointer-events-none absolute -top-10 -end-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "var(--teal)" }}
                aria-hidden="true"
              />
              <p
                className="text-[36px] font-extrabold leading-none lg:text-[48px]"
                style={{ color: "rgba(50, 168, 141, 0.15)" }}
              >
                {item.num}
              </p>
              <h3 className="mt-3 text-lg font-bold text-(--ink)">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-(--ink-2)">{item.q}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-(--teal)">
                {item.link}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" strokeWidth={2} />
              </span>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
