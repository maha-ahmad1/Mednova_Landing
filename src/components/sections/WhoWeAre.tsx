import Image from "next/image";
import { useTranslations } from "next-intl";
import { MapPin } from "lucide-react";
import SectionReveal from "@/components/ui/SectionReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

export default function WhoWeAre() {
  const t = useTranslations("who");

  return (
    <section
      id="who-we-are"
      data-section="who-we-are"
      className="scroll-mt-24 bg-[#F2F6F4] py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 md:grid-cols-12">
        <SectionReveal className="md:col-span-7">
          <EyebrowLabel>{t("eyebrow")}</EyebrowLabel>
          <h2 className="mt-4 text-3xl font-extrabold text-(--ink) sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-6 text-base leading-relaxed text-(--ink-2)">{t("p1")}</p>
          <p className="mt-4 text-base leading-relaxed text-(--ink-2)">{t("p2")}</p>
          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-(--border) bg-white px-4 py-2 text-sm font-medium text-(--ink-2)">
            <MapPin className="h-4 w-4 text-(--teal)" strokeWidth={1.75} />
            {t("location")}
          </span>
        </SectionReveal>

        <SectionReveal delay={1} className="md:col-span-5">
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl bg-white shadow-sm">
            <Image
              src="/images/why-mednova.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 400px, 90vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 start-4 rounded-xl bg-white/95 px-4 py-3 shadow-lg backdrop-blur-sm">
              <p className="whitespace-pre-line text-sm font-semibold text-(--ink)">
                {t("imgTag")}
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
