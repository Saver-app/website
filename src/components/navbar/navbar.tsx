"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

import { Icon } from "@/components/icon/icon";
import type { MATERIAL_SYMBOLS } from "@/constants";
import styles from "./navbar.module.css";

interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

interface NavFeature extends NavLink {
  icon: (typeof MATERIAL_SYMBOLS)[number];
  description: string;
}

interface NavbarProps {
  logo: React.ReactNode;
  /* What Saver does, each with a line about it. Shown in the opened panel. */
  features: readonly NavFeature[];
  /* Where Saver runs, as a plain list beside the features. */
  devices: readonly NavLink[];
  links: readonly NavLink[];
  action: React.ReactNode;
  /*
    A second action for the burger menu only. The compact bar has room for one
    button, but the open menu can carry an alternative route into the app.
  */
  mobileAction?: React.ReactNode;
}

type OpenPanel = "features" | "menu" | null;

const FEATURES_PANEL_ID = "navbar-features";
const MOBILE_MENU_ID = "navbar-mobile-menu";

/*
  Drawn here rather than set in the icon font: this is the only way into the
  navigation on a phone, so it should not wait for a font from another host,
  or turn into the word "menu" where that font is blocked.
*/
function MenuGlyph({ open }: { open: boolean }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {open ? (
        <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
      ) : (
        <path d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
      )}
    </svg>
  );
}

function ChevronGlyph() {
  return (
    <svg
      className={styles.chevron}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

interface NavAnchorProps {
  link: NavLink;
  onClick: () => void;
  children?: React.ReactNode;
}

function NavAnchor({ link, onClick, children }: NavAnchorProps) {
  const content = children ?? link.label;

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noreferrer" onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <Link
      href={link.href.startsWith("#") ? `/${link.href}` : link.href}
      onClick={onClick}
    >
      {content}
    </Link>
  );
}

export function Navbar({
  logo,
  features,
  devices,
  links,
  action,
  mobileAction,
}: NavbarProps) {
  const pathname = usePathname();
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const featuresButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closePanel = () => setOpenPanel(null);
  const togglePanel = (panel: Exclude<OpenPanel, null>) =>
    setOpenPanel((current) => (current === panel ? null : panel));

  /* Each panel belongs to one side of this width, so crossing it closes both. */
  useEffect(() => {
    const mediaQuery = window.matchMedia("(width < 768px)");
    const handleMediaChange = () => setOpenPanel(null);

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  /*
    An open panel covers part of the page without blocking the rest of it, so
    it gets the two ways out people try first: Escape, and a tap anywhere else.
  */
  useEffect(() => {
    if (!openPanel) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        const button =
          openPanel === "menu" ? menuButtonRef : featuresButtonRef;

        setOpenPanel(null);
        button.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      const container = containerRef.current;

      if (
        container &&
        event.target instanceof Node &&
        !container.contains(event.target)
      ) {
        setOpenPanel(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [openPanel]);

  /*
    Tabbing past the last link leaves the panel, so it closes behind. Safari
    does not focus a button on click and reports no target then, which must not
    count as leaving.
  */
  const handleBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (
      event.relatedTarget instanceof Node &&
      !event.currentTarget.contains(event.relatedTarget)
    ) {
      setOpenPanel(null);
    }
  };

  /* The same content in both panels; only the layout around it differs. */
  const overview = (
    <div className={styles.overview}>
      <ul className={styles.features} role="list">
        {features.map((feature) => (
          <li key={feature.label}>
            <NavAnchor link={feature} onClick={closePanel}>
              <span className={styles.featureIcon} aria-hidden="true">
                <Icon name={feature.icon} size={21} />
              </span>
              <span className={styles.featureName}>{feature.label}</span>{" "}
              <span className={styles.featureDescription}>
                {feature.description}
              </span>
            </NavAnchor>
          </li>
        ))}
      </ul>

      <div className={styles.devices}>
        <p>Works on</p>
        <ul role="list">
          {devices.map((device) => (
            <li key={device.label}>
              <NavAnchor link={device} onClick={closePanel} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <>
      <div className={styles.spacer}></div>
      <div
        className={styles.navbarContainer}
        ref={containerRef}
        onBlur={handleBlur}
      >
        <nav className={styles.navbar} aria-label="Main">
          <Link
            className={styles.logo}
            href="/"
            /* On the home page itself this would load the page a second time. */
            prefetch={pathname === "/" ? false : undefined}
            onClick={closePanel}
          >
            {logo}
          </Link>

          <ul className={styles.navLinks} role="list">
            <li>
              <button
                ref={featuresButtonRef}
                type="button"
                onClick={() => togglePanel("features")}
                aria-expanded={openPanel === "features"}
                aria-controls={
                  openPanel === "features" ? FEATURES_PANEL_ID : undefined
                }
              >
                Features
                <ChevronGlyph />
              </button>
            </li>
            {links.map((link) => (
              <li key={link.href}>
                <NavAnchor link={link} onClick={closePanel} />
              </li>
            ))}
          </ul>

          <div className={styles.action}>{action}</div>

          <button
            ref={menuButtonRef}
            type="button"
            className={styles.mobileMenuButton}
            onClick={() => togglePanel("menu")}
            aria-label="Menu"
            aria-expanded={openPanel === "menu"}
            aria-controls={openPanel === "menu" ? MOBILE_MENU_ID : undefined}
          >
            <MenuGlyph open={openPanel === "menu"} />
          </button>
        </nav>

        {openPanel === "features" && (
          <div className={styles.panel} id={FEATURES_PANEL_ID}>
            {overview}
          </div>
        )}

        {openPanel === "menu" && (
          <div
            className={`${styles.panel} ${styles.mobileMenu}`}
            id={MOBILE_MENU_ID}
          >
            {overview}
            <ul className={styles.mobileMenuLinks} role="list">
              {links.map((link) => (
                <li key={link.href}>
                  <NavAnchor link={link} onClick={closePanel} />
                </li>
              ))}
            </ul>
            {mobileAction && (
              <div className={styles.mobileMenuAction} onClick={closePanel}>
                {mobileAction}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
