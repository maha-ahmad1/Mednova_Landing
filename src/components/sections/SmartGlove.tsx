import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import SectionReveal from "@/components/ui/SectionReveal";
import styles from "./SmartGlove.module.css";

export default function SmartGlove() {
  const t = useTranslations("glove");
  const locale = useLocale();
  const specs = t.raw("specs") as string[];
  const numberFormatter = new Intl.NumberFormat(locale === "ar" ? "ar" : "en", {
    minimumIntegerDigits: 2,
  });

  return (
    <section id="smart-glove" data-section="smart-glove" className={styles.section}>
      <div className={styles.grid}>
        <SectionReveal className={styles.textColumn}>
          <span className={styles.eyebrow}>
            <span className={styles.eyebrowLine} aria-hidden="true" />
            {t("badge")}
          </span>

          <h2 className={styles.title}>
            {t("title1")} <span className={styles.titleAccent}>{t("title2")}</span>
          </h2>

          <p className={styles.body}>{t("body")}</p>

          <div className={styles.specs}>
            {specs.map((spec, i) => (
              <div key={spec} className={styles.specRow}>
                <span className={styles.specNum}>{numberFormatter.format(i + 1)}</span>
                <p className={styles.specText}>{spec}</p>
              </div>
            ))}
          </div>

          <div className={styles.ctaRow}>
            <a href="#final-cta" className={`${styles.btnPrimary} btn-animate-primary`}>
              {t("ctaSecondary")}
            </a>
            <a
              href={`https://mednovacare.com/${locale}/smartgloves`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btnSecondary} btn-animate-ghost`}
            >
              {t("ctaPrimary")}
            </a>
          </div>
        </SectionReveal>

        <div className={styles.imageColumn}>
          <div className={styles.ambientGlow} aria-hidden="true" />
          <div className={styles.dotGrid} aria-hidden="true" />
          <div className={styles.imageStage}>
            <div className={styles.rotatingRing} aria-hidden="true" />
            <div className={styles.glowRing} aria-hidden="true" />
            <div className={styles.imageWrap}>
              <Image
                src="/images/smart-glove.png"
                alt=""
                fill
                sizes="(min-width: 768px) 400px, 90vw"
                className={styles.image}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
