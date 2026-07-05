import { useState, useEffect } from "react";
import styles from "./Videos.module.scss";
import { useLanguage, useTranslations } from "../../i18n/utils";
import { Placeholder } from "@components/placeholder/Placeholder";
import clsx from "clsx";
import { useReveal } from "../../hooks/useReveal";

export const Videos = () => {
  const [isClient, setIsClient] = useState(false);
  const [video1Loaded, setVideo1Loaded] = useState(false);
  const [video2Loaded, setVideo2Loaded] = useState(false);

  const lang = useLanguage();
  const t = useTranslations(lang);
  const { ref: revealRef, revealed } = useReveal<HTMLElement>();

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section
      ref={revealRef}
      className={clsx(styles.videos, "wave-top", { revealed })}
      id="videos"
    >
      <div className={styles.videos__wrapper}>
        <div className={styles.videos__header}>
          <span className={styles.videos__eyebrow} data-reveal>
            {t("eyebrow.videos")}
          </span>
          <h2
            className={`${styles.videos__title} section-title`}
            data-reveal
            data-reveal-delay="1"
          >
            {t("videos.title")}
          </h2>
        </div>

        <div className={styles.videos__grid}>
          <div
            className={clsx(styles["videos__video-1"], "lift")}
            data-reveal
            data-reveal-delay="2"
          >
            {isClient ? (
              <>
                {!video1Loaded && <Placeholder height={320} />}
                <iframe
                  className={styles.videos__iframe}
                  src="https://www.youtube-nocookie.com/embed/WL7YcduiG3w?si=rxBgG_NUN54dGxqM"
                  title="Samantha Zul - Video 1"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  onLoad={() => setVideo1Loaded(true)}
                  style={{ visibility: video1Loaded ? "visible" : "hidden" }}
                />
              </>
            ) : (
              <Placeholder height={320} />
            )}
          </div>

          <div
            className={clsx(styles["videos__video-2"], "lift")}
            data-reveal
            data-reveal-delay="3"
          >
            {isClient ? (
              <>
                {!video2Loaded && <Placeholder height={320} />}
                <iframe
                  className={styles.videos__iframe}
                  src="https://www.youtube-nocookie.com/embed/GaXbUI8dLkg?si=JYp4_lf7iLiqBbok"
                  title="Samantha Zul - Video 2"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  onLoad={() => setVideo2Loaded(true)}
                  style={{ visibility: video2Loaded ? "visible" : "hidden" }}
                />
              </>
            ) : (
              <Placeholder height={320} />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
