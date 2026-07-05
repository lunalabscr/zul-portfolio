import clsx from "clsx";
import styles from "./Lavanda.module.scss";
import { InstagramEmbed } from "react-social-media-embed";
import { useEffect, useState } from "react";
import { useLanguage, useTranslations } from "../../i18n/utils";
import { Placeholder } from "@components/placeholder/Placeholder";
import { useReveal } from "../../hooks/useReveal";

export const Lavanda = () => {
  const [client, setClient] = useState(false);
  const lang = useLanguage();
  const t = useTranslations(lang);
  const { ref: revealRef, revealed } = useReveal<HTMLElement>();

  useEffect(() => {
    setClient(true);
  }, []);
  return (
    <section
      ref={revealRef}
      className={clsx(styles.lavanda, "wave-top", { revealed })}
      id="lavanda"
    >
      <div
        className="deco-blob"
        style={{
          width: 380,
          height: 380,
          top: -110,
          right: -110,
          background: "#5392b122",
          animation: "floatBlobSlow 18s ease-in-out infinite",
        }}
      />
      <div className={styles.lavanda__wrapper}>
        <div className={styles.lavanda__info}>
          <span className={styles.lavanda__eyebrow} data-reveal>
            {t("eyebrow.lavanda")}
          </span>
          <img
            alt="Espacio Lavanda Yoga Studio"
            className={styles.lavanda__logo}
            src={import.meta.env.BASE_URL + "images/LAVANDA.webp"}
            data-reveal
            data-reveal-delay="1"
          />
          <p
            className={styles["lavanda__info-text"]}
            data-reveal
            data-reveal-delay="2"
          >
            {t("lavanda.text")}
          </p>
        </div>
        {client && (
          <div data-reveal="right" data-reveal-delay="1">
            <InstagramEmbed
              url="https://www.instagram.com/espaciolavandacr/p/DL5Qk5Xu_D-/"
              embedPlaceholder={<Placeholder />}
            />
          </div>
        )}
      </div>
    </section>
  );
};
