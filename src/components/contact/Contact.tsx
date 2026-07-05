import clsx from "clsx";
import styles from "./Contact.module.scss";
import { useMemo } from "react";
import { useLanguage, useTranslations } from "../../i18n/utils";
import { useParallax } from "../../hooks/useParallax";
import { useReveal } from "../../hooks/useReveal";

const socialMedia = [
  {
    icon: "bi bi-instagram",
    url: "https://www.instagram.com/samanthazul_/#",
    name: "instagram",
  },
  {
    icon: "bi bi-facebook",
    url: "https://www.facebook.com/share/1BgQwr3Hxn/?mibextid=wwXIfr ",
    name: "facebook",
  },
  {
    icon: "bi bi-youtube",
    url: "https://youtube.com/@samanthazul?si=QXuuXXW_Ta3RsjJQ ",
    name: "youtube",
  },
  {
    icon: "bi bi-envelope-fill",
    url: "mailto:samanthazulcostarica@gmail.com",
    name: "email",
  },
];

export const Contact = () => {
  const lang = useLanguage();
  const t = useTranslations(lang);
  const parallaxRef = useParallax<HTMLDivElement>(0.1);
  const { ref: revealRef, revealed } = useReveal<HTMLElement>();

  const getSocialMediaA = useMemo(() => {
    return socialMedia.map((social) => (
      <a
        aria-label={`Link to ${social.name}`}
        href={social.url}
        key={social.url}
      >
        <i className={social.icon}></i>
      </a>
    ));
  }, []);

  return (
    <footer
      ref={revealRef}
      className={clsx(styles.contact, "wave-top", { revealed })}
      id="contact"
    >
      <div ref={parallaxRef} className={styles["image-container"]}>
        <img
          alt="Samantha Zul  contact image"
          src={import.meta.env.BASE_URL + "images/ORBITA-36.webp"}
        />
      </div>
      <div className={styles["contact__gradient"]} />

      <div className={styles.contact__info}>
        <span className={styles["contact__eyebrow"]} data-reveal>
          {t("eyebrow.contact")}
        </span>
        <p
          className={styles.contact__info__text}
          data-reveal
          data-reveal-delay="1"
        >
          {t("contact.text1")}
        </p>
        <p
          className={styles.contact__info__text}
          data-reveal
          data-reveal-delay="2"
        >
          {t("contact.text2")}
        </p>
        <div className={styles.contact__info__icons}>{getSocialMediaA}</div>
      </div>
    </footer>
  );
};
