"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";
import SectionReveal from "@/components/ui/SectionReveal";
import EyebrowLabel from "@/components/ui/EyebrowLabel";

interface TrustItem {
  num: string;
  title: string;
}

export default function TrustSection() {
  const t = useTranslations("trust");
  const items = t.raw("items") as TrustItem[];
  const partnersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = partnersRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const logos = container.querySelectorAll<HTMLElement>(".partner-logo-wrap");
          logos.forEach((logo, i) => {
            setTimeout(() => {
              logo.classList.add("partner-visible");
            }, i * 80);
          });
          observer.unobserve(container);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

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

        {/* ── Partners ─────────────────────────────────── */}
        <div className="mt-16 pt-12 border-t border-(--border)" ref={partnersRef}>

          {/* Eyebrow — matches site pattern exactly */}
          <div className="flex items-center justify-center gap-2 mb-5">
            <span className="inline-block w-5 h-[2px] shrink-0"
              style={{ background: 'var(--teal)' }} />
            <span className="text-[11px] font-extrabold tracking-[.14em] uppercase"
              style={{ color: 'var(--teal)' }}>
              {t('partnersLabel')}
            </span>
            <span className="inline-block w-5 h-[2px] shrink-0"
              style={{ background: 'var(--teal)' }} />
          </div>

          {/* Title */}
          <h2
            className="text-center font-bold mb-3"
            style={{
              fontSize: 'clamp(20px, 2.8vw, 30px)',
              color: 'var(--ink)',
              letterSpacing: '-.01em',
              lineHeight: 1.25,
            }}
          >
            {t('partnersTitle')}
          </h2>

          {/* Subtitle */}
          <p
            className="text-center max-w-[480px] mx-auto mb-14"
            style={{ fontSize: '15px', color: 'var(--gray)', lineHeight: 1.75 }}
          >
            {t('partnersSub')}
          </p>

          {/* Logos grid — 5 per row desktop, 3 tablet, 2 mobile */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-10 gap-y-10
                          max-w-[900px] mx-auto items-center justify-items-center px-4">

            <div className="partner-logo-wrap" style={{ '--i': '0' } as React.CSSProperties}>
              <Image src="/images/partners/industrial-innovation-academy.png"
                alt="أكاديمية الابتكار الصناعي"
                width={130} height={52} className="partner-logo" />
            </div>

            <div className="partner-logo-wrap" style={{ '--i': '1' } as React.CSSProperties}>
              <Image src="/images/partners/angola-hospital.png"
                alt="مستشفى أنغولا العام"
                width={130} height={52} className="partner-logo" />
            </div>

            <div className="partner-logo-wrap" style={{ '--i': '2' } as React.CSSProperties}>
              <Image src="/images/partners/riyada.png"
                alt="ريادة"
                width={130} height={52} className="partner-logo" />
            </div>

            <div className="partner-logo-wrap" style={{ '--i': '3' } as React.CSSProperties}>
              <Image src="/images/partners/ministry-of-health.png"
                alt="وزارة الصحة"
                width={130} height={52} className="partner-logo" />
            </div>

            <div className="partner-logo-wrap" style={{ '--i': '4' } as React.CSSProperties}>
              <Image src="/images/partners/impact-research-group.png"
                alt="IMPACT Research Group"
                width={130} height={52} className="partner-logo" />
            </div>

            <div className="partner-logo-wrap" style={{ '--i': '5' } as React.CSSProperties}>
              <Image src="/images/partners/hengming.png"
                alt="Hengming"
                width={130} height={52} className="partner-logo" />
            </div>

            <div className="partner-logo-wrap" style={{ '--i': '6' } as React.CSSProperties}>
              <Image src="/images/partners/ithaca-group.png"
                alt="مجموعة إذكاء"
                width={130} height={52} className="partner-logo" />
            </div>

            <div className="partner-logo-wrap" style={{ '--i': '7' } as React.CSSProperties}>
              <Image src="/images/partners/tacti-sense.png"
                alt="TactiSense"
                width={130} height={52} className="partner-logo" />
            </div>

            <div className="partner-logo-wrap" style={{ '--i': '8' } as React.CSSProperties}>
              <Image src="/images/partners/syrebo.png"
                alt="SYREBO"
                width={130} height={52} className="partner-logo" />
            </div>

          </div>

          {/* Bottom padding */}
          <div className="pb-4" />

        </div>
      </div>
    </section>
  );
}
