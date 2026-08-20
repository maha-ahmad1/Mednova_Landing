import Image from "next/image";
import { useTranslations } from "next-intl";
import SectionReveal from "@/components/ui/SectionReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

interface TrustItem {
  num: string;
  title: string;
}

export default function TrustSection() {
  const t = useTranslations("trust");
  const items = t.raw("items") as TrustItem[];

  return (
    <section id="trust" data-section="trust" className="scroll-mt-24 bg-white pb-12 md:pb-20 lg:pb-24">
      <div className="relative h-60 w-full overflow-hidden md:h-80 lg:h-120">
        <Image
          src="/images/sports-rehab.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(17,24,39,0.55) 0%, rgba(17,24,39,0.2) 45%, #FFFFFF 100%)",
          }}
          aria-hidden="true"
        />
        <div className="relative flex h-full items-end justify-center px-6 pb-20">
          <div className="text-center">
            <EyebrowLabel centered light>
              {t("eyebrow")}
            </EyebrowLabel>
            <h2 className="mt-4 max-w-2xl text-3xl font-extrabold text-white sm:text-4xl">
              {t("title")}
            </h2>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto mt-0 max-w-6xl px-5 md:-mt-7.5 md:px-6 lg:-mt-10 lg:px-12">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <SectionReveal
              key={item.num}
              delay={(i % 4) as 0 | 1 | 2 | 3}
              className="rounded-2xl bg-white p-6 text-center shadow-lg"
            >
              <p className="text-sm font-extrabold text-(--teal)">{item.num}</p>
              <p className="mt-2 text-sm font-semibold leading-relaxed text-(--ink)">
                {item.title}
              </p>
            </SectionReveal>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-(--gray)">
            {t("partnersLabel")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 opacity-50 md:gap-10">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-8 w-20 rounded bg-(--border) md:w-24" aria-hidden="true" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
