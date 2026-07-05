import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./Header.module.scss";
import { useHeaderColor } from "src/hooks/useHeaderColor";
import clsx from "clsx";
import { useLanguage, useTranslations } from "../../i18n/utils";

export const Header = () => {
  const [navOpen, setNavOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  const sectionIds = [
    "home",
    "bio",
    "music",
    "videos",
    "store",
    "events",
    "lavanda",
    "contact",
  ];
  const activeSection = useHeaderColor(sectionIds);
  const lang = useLanguage();
  const t = useTranslations(lang);

  const navListRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });

  const toggleNavigation = () => {
    setNavOpen(!navOpen);
  };

  const pages = useMemo(
    () => [
      { name: t("nav.bio"), path: "#bio" },
      { name: t("nav.music"), path: "#music" },
      { name: t("nav.videos"), path: "#videos" },
      { name: t("nav.store"), path: "#store" },
      { name: t("nav.concerts"), path: "#events" },
      { name: t("nav.lavanda"), path: "#lavanda" },
      { name: t("nav.contact"), path: "#contact" },
    ],
    [lang]
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = navOpen ? "hidden" : "auto";
  }, [navOpen]);

  useLayoutEffect(() => {
    const targetIndex =
      hoveredIndex ?? pages.findIndex((p) => p.path === `#${activeSection}`);
    const el = linkRefs.current[targetIndex];
    const list = navListRef.current;

    if (!el || !list) {
      setIndicator((prev) => (prev.opacity === 0 ? prev : { ...prev, opacity: 0 }));
      return;
    }

    const listRect = list.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const next = {
      left: elRect.left - listRect.left,
      width: elRect.width,
      opacity: 1,
    };
    setIndicator((prev) =>
      prev.left === next.left && prev.width === next.width && prev.opacity === next.opacity
        ? prev
        : next
    );
  }, [activeSection, hoveredIndex, pages]);

  const pageLinks = pages.map((item, index) => (
    <li key={item.name}>
      <a
        ref={(el) => {
          linkRefs.current[index] = el;
        }}
        href={item.path}
        onMouseEnter={() => setHoveredIndex(index)}
        onMouseLeave={() => setHoveredIndex(null)}
        className={clsx(
          styles["header__nav__link"],
          styles[`header__title-${activeSection}`]
        )}
      >
        {item.name}
      </a>
    </li>
  ));

  const mobileLinks = pages.map((item, index) => (
    <li
      key={item.name}
      className={styles["header__drawer__item"]}
      style={{ transitionDelay: navOpen ? `${0.08 + index * 0.05}s` : "0s" }}
    >
      <a href={item.path} onClick={() => setNavOpen(false)}>
        {item.name}
      </a>
    </li>
  ));

  return (
    <header
      className={`${styles.header} ${styles[`header--${activeSection}`]}`}
    >
      <nav className={styles.header__nav}>
        <a href="#home" className={styles["header__brand"]}>
          <h1
            className={clsx(
              styles.header__title,
              styles[`header__title-${activeSection}`]
            )}
          >
            Samantha Zul
          </h1>
        </a>
        <div
          className={styles["header__nav__wrap"]}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <span
            className={styles["header__nav__indicator"]}
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: indicator.width,
              opacity: indicator.opacity,
            }}
            aria-hidden
          />
          <ul ref={navListRef} className={styles["header__nav__ul"]}>
            {pageLinks}
          </ul>
        </div>
        <button
          aria-label={navOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={navOpen}
          onClick={toggleNavigation}
          className={clsx(
            styles["header__burger"],
            styles[`header__toggle-${activeSection}`],
            { [styles["header__burger--open"]]: navOpen }
          )}
        >
          <span className={styles["header__burger__bar"]} />
          <span className={styles["header__burger__bar"]} />
          <span className={styles["header__burger__bar"]} />
        </button>
      </nav>

      {mounted &&
        createPortal(
          <div
            className={clsx(styles["header__drawer"], {
              [styles["header__drawer--open"]]: navOpen,
            })}
          >
            <div
              className={clsx("deco-blob", styles["header__drawer__blob"])}
              style={{
                animation: "floatBlobSlow 14s ease-in-out infinite",
              }}
            />
            <ul className={styles["header__drawer__list"]}>
              <li
                className={styles["header__drawer__item"]}
                style={{ transitionDelay: navOpen ? "0.02s" : "0s" }}
              >
                <a
                  href="#home"
                  onClick={() => setNavOpen(false)}
                  className={styles["header__drawer__brand"]}
                >
                  Samantha Zul
                </a>
              </li>
              {mobileLinks}
            </ul>
          </div>,
          document.body
        )}
    </header>
  );
};
