import { useLanguage, useTranslations } from "../../i18n/utils";
import styles from "./Concerts.module.scss";
import clsx from "clsx";
import { useParallax } from "../../hooks/useParallax";
import { useReveal } from "../../hooks/useReveal";

export const Concerts = () => {
  const lang = useLanguage();
  const t = useTranslations(lang);
  const parallaxRef = useParallax<HTMLDivElement>(0.07);
  const { ref: revealRef, revealed } = useReveal<HTMLElement>();

  return (
    <section
      ref={revealRef}
      className={clsx(styles.concerts, "wave-top", { revealed })}
      id="events"
    >
      <div className={styles["concerts__ring"]} />
      <div
        ref={parallaxRef}
        className={styles["concerts__image-wrap"]}
        data-reveal
      >
        <img
          className={styles["concerts__image"]}
          src={import.meta.env.BASE_URL + "images/ORBITA-29.webp"}
          srcSet={`
            ${import.meta.env.BASE_URL}images/ORBITA-29-480.webp 480w,
            ${import.meta.env.BASE_URL}images/ORBITA-29-768.webp 768w,
            ${import.meta.env.BASE_URL}images/ORBITA-29-1200.webp 1200w,
            ${import.meta.env.BASE_URL}images/ORBITA-29.webp 1920w
          `}
          sizes="(max-width: 900px) 88vw, 460px"
          alt="Samantha Zul - Imagen de concierto, presentación en vivo"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={styles["concerts__text"]}>
        <span className={styles.concerts__eyebrow} data-reveal>
          {t("eyebrow.concerts")}
        </span>
        <p
          className={styles.concerts__title}
          data-reveal
          data-reveal-delay="1"
        >
          {t("concerts.title")}
        </p>
        <p
          className={styles.concerts__upcoming}
          data-reveal
          data-reveal-delay="2"
        >
          {t("concerts.upcoming")}
        </p>
      </div>
    </section>
  );
};
