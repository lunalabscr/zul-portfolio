import { useState, useEffect } from "react";
import styles from "./Music.module.scss";
import { useLanguage, useTranslations } from "../../i18n/utils";
import { Placeholder } from "@components/placeholder/Placeholder";
import clsx from "clsx";
import { useReveal } from "../../hooks/useReveal";

export const Music = () => {
  const [isClient, setIsClient] = useState(false);
  const [loading, setLoading] = useState(true);
  const lang = useLanguage();
  const t = useTranslations(lang);
  const { ref: revealRef, revealed } = useReveal<HTMLElement>();

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section
      ref={revealRef}
      className={clsx(styles.music, "wave-top", { revealed })}
      id="music"
    >
      <div
        className="deco-blob"
        style={{
          width: 420,
          height: 420,
          bottom: -140,
          right: -120,
          background: "#a5d17422",
          animation: "floatBlobSlow 17s ease-in-out infinite",
        }}
      />
      <div className={styles.music__wrapper}>
        <article data-reveal="left">
          <span className={styles.music__eyebrow} data-reveal>
            {t("eyebrow.music")}
          </span>
          <h2
            className={`${styles.music__title} section-title`}
            data-reveal
            data-reveal-delay="1"
          >
            {t("music.title")}
          </h2>
          <p
            className={styles.music__text}
            data-reveal
            data-reveal-delay="2"
          >
            {t("music.text.paragraph1")}
          </p>
          <br />
          <p
            className={styles.music__text}
            data-reveal
            data-reveal-delay="3"
          >
            {t("music.text.paragraph2")}
          </p>
        </article>
        {isClient && (
          <div className={styles.music__embedCol}>
            <iframe
              onLoad={() => {
                setLoading(false);
              }}
              allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
              frameBorder="0"
              title="Samantha Zul Apple Music"
              height="450"
              className={clsx(styles.iframe, {
                [styles["iframe__loading"]]: loading,
              })}
              sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
              src="https://embed.music.apple.com/cr/album/%C3%B3rbita-plantae-ep/1808618082"
            ></iframe>
            {loading && <Placeholder height={500} />}
          </div>
        )}
      </div>
    </section>
  );
};
