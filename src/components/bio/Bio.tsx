import clsx from "clsx";
import styles from "./Bio.module.scss";
import { useLanguage, useTranslations } from "../../i18n/utils";
import { useParallax } from "../../hooks/useParallax";
import { useReveal } from "../../hooks/useReveal";

export const Bio = () => {
  const lang = useLanguage();
  const t = useTranslations(lang);
  const parallaxRef = useParallax<HTMLDivElement>(0.05);
  const { ref: revealRef, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={revealRef}
      className={clsx(styles.bio, { revealed })}
      id="bio"
    >
      <div
        className="deco-blob"
        style={{
          width: 460,
          height: 460,
          top: -100,
          left: -160,
          background: "#ab876944",
          animation: "floatBlob 15s ease-in-out infinite",
        }}
      />
      <div className={styles.bio__grid}>
        <div
          ref={parallaxRef}
          className={styles["bio__image-col"]}
          data-reveal="left"
        >
          <img
            src={import.meta.env.BASE_URL + "images/ORBITA-42.webp"}
            srcSet={`
              ${import.meta.env.BASE_URL}images/ORBITA-42-480.webp 480w,
              ${import.meta.env.BASE_URL}images/ORBITA-42-768.webp 768w,
              ${import.meta.env.BASE_URL}images/ORBITA-42-1200.webp 1200w,
              ${import.meta.env.BASE_URL}images/ORBITA-42.webp 1920w
            `}
            sizes="(max-width: 900px) 100vw, 44vw"
            className={styles.bio__image}
            alt="Samantha Zul - Foto biográfica, artista musical"
            loading="lazy"
            decoding="async"
          />
        </div>
        <article className={styles["bio__text-col"]}>
          <span className={styles.bio__eyebrow} data-reveal>
            {t("eyebrow.bio")}
          </span>
          <h2
            className={`${styles.bio__title} section-title`}
            data-reveal
            data-reveal-delay="1"
          >
            {t("bio.title")}
          </h2>
          <p className={styles.bio__text} data-reveal data-reveal-delay="2">
            {t("bio.text.paragraph1")}
          </p>
          <p className={styles.bio__text} data-reveal data-reveal-delay="3">
            {t("bio.text.paragraph2")}
          </p>
          <p className={styles.bio__text} data-reveal data-reveal-delay="3">
            {t("bio.text.paragraph3")}
          </p>
        </article>
      </div>
    </section>
  );
};
