"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

interface ParticipantItem {
  num: string;
  title: string;
  q: string;
  link: string;
  href: string;
}

export default function FourParticipants() {
  const t = useTranslations("participants");
  const gridRef = useRef<HTMLDivElement>(null);

  const items = t.raw("items") as ParticipantItem[];

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const cards = grid.querySelectorAll<HTMLElement>(".participant-card");
          cards.forEach((card, i) => {
            setTimeout(() => {
              card.classList.add("participant-card--visible");
            }, i * 120);
          });
          observer.unobserve(grid);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(grid);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="four-participants"
      data-section="four-participants"
      className="scroll-mt-24 py-[140px]"
      style={{ background: "var(--surface)", position: "relative", overflow: "hidden" }}
    >
      {/* Subtle ring decorations */}
      <div className="participant-ring participant-ring--lg" />
      <div className="participant-ring participant-ring--sm" />

      <div className="max-w-[1300px] mx-auto px-6 relative z-10">

        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-2 mb-5">
          <span className="inline-block w-5 h-[2px] shrink-0"
            style={{ background: "var(--teal)" }} />
          <span className="text-[11px] font-extrabold tracking-[.14em] uppercase"
            style={{ color: "var(--teal)" }}>
            {t("eyebrow")}
          </span>
          <span className="inline-block w-5 h-[2px] shrink-0"
            style={{ background: "var(--teal)" }} />
        </div>

        {/* Title */}
        <h2
          className="text-center font-bold mb-4"
          style={{
            fontSize: "clamp(28px, 4vw, 48px)",
            color: "var(--ink)",
            letterSpacing: "-.02em",
            lineHeight: 1.1,
          }}
        >
          {t("title")}
        </h2>

        {/* Subtitle */}
        <p
          className="text-center max-w-[500px] mx-auto mb-20"
          style={{ fontSize: "16px", color: "var(--gray)", lineHeight: 1.8 }}
        >
          {t("sub")}
        </p>

        {/* Cards grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-0"
          style={{
            borderRadius: "20px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {items.map((item, index) => (
            <a
              key={index}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="participant-card"
            >
              {/* Number */}
              <div className="participant-num">{item.num}</div>

              {/* Title */}
              <div className="participant-title">{item.title}</div>

              {/* Question */}
              <div className="participant-q">{item.q}</div>

              {/* Link label */}
              <div className="participant-link">
                {item.link} ←
              </div>

              {/* Top border animation */}
              <div className="participant-top-line" />
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
