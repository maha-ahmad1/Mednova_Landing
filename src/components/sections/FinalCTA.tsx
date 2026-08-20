"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import RingMotif from "@/components/ui/RingMotif";
import SectionReveal from "@/components/ui/SectionReveal";

export default function FinalCTA() {
  const t = useTranslations("cta");
  const tf = useTranslations("footer");

  return (
    <section
      id="final-cta"
      data-section="final-cta"
      className="scroll-mt-24 relative overflow-hidden py-24 text-white"
      style={{ background: "var(--grad-dark)" }}
    >
      <div
        className="pointer-events-none absolute -top-24 end-[-120px] hidden h-[420px] w-[420px] rounded-full opacity-20 blur-3xl lg:block"
        style={{ background: "var(--teal)" }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 start-[-100px] hidden h-[360px] w-[360px] rounded-full opacity-10 blur-3xl lg:block"
        style={{ background: "var(--teal-light)" }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-0 lg:grid-cols-2 lg:gap-12 lg:px-6">
        <SectionReveal className="order-2 flex flex-col gap-6 px-5 pt-12 pb-16 lg:order-1 lg:px-0 lg:py-0">
          <RingMotif size={56} variant="full" />
          <span className="text-xs font-semibold uppercase tracking-wide text-(--teal-light)">
            {t("eyebrow")}
          </span>
          <h2 className="text-[clamp(28px,7vw,36px)] font-extrabold leading-tight lg:text-4xl">
            {t("title1")} {t("title2")}{" "}
            <span className="text-(--teal-light)">{t("titleAccent")}</span>
          </h2>
          <p className="max-w-md text-base leading-relaxed text-white/70">{t("body")}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://mednovacare.com/ar/specialists"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-animate-primary inline-flex w-full items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-(--ink-2) shadow-md transition-transform hover:scale-[1.02] md:w-auto"
            >
              {t("primary")}
            </a>
          </div>

          {/* Contact options row */}
          <div className="flex flex-col items-start gap-3 mt-2 md:flex-row md:items-center md:flex-wrap md:gap-5">
            <span className="text-[13px] text-white/35">{tf("contactLabel")}</span>

            {/* WhatsApp */}
            <a
              href="https://wa.me/96892349692"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[13px] font-semibold transition-colors duration-200"
              style={{ color: "var(--teal-light)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--teal-light)")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {tf("whatsapp")}
            </a>

            <span className="text-white/15 text-xs">|</span>

            {/* Email */}
            <a
              href="mailto:info@mednovacare.com"
              className="flex items-center gap-2 text-[13px] font-semibold transition-colors duration-200"
              style={{ color: "var(--teal-light)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--teal-light)")}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              {tf("email")}
            </a>
          </div>
        </SectionReveal>

        <SectionReveal
          delay={1}
          className="order-1 relative h-[56vw] w-full overflow-hidden rounded-none md:h-[48vw] lg:order-2 lg:aspect-4/5 lg:h-auto lg:rounded-3xl"
        >
          <Image
            src="/images/hero-session.png"
            alt=""
            fill
            sizes="(min-width: 768px) 480px, 90vw"
            className="object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 lg:hidden"
            style={{
              background:
                "linear-gradient(to bottom, transparent 40%, rgba(10,26,21,1) 100%)",
            }}
            aria-hidden="true"
          />
        </SectionReveal>
      </div>
    </section>
  );
}
