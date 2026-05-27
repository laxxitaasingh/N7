"use client";

import { useState } from "react";
import { navigationItems } from "@/lib/content";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={[styles.header, isMenuOpen ? styles.headerOpen : ""].join(" ")}>
      <div className={styles.inner}>
        <a className={styles.logo} href="/" aria-label="N7 home">
          N7
        </a>

        <nav
          id="site-navigation"
          className={[styles.nav, isMenuOpen ? styles.navOpen : ""].join(" ")}
          aria-label="Main navigation"
        >
          {navigationItems.map((item) => (
            <a key={item.label} className={styles.navLink} href={item.href} onClick={() => setIsMenuOpen(false)}>
              <span>{item.label}</span>
              {item.hasDropdown ? <span className={styles.chevron} aria-hidden="true" /> : null}
            </a>
          ))}
        </nav>

        <a className={styles.demoButton} href="#request-demo">
          Request Demo
        </a>

        <button
          className={styles.menuButton}
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-controls="site-navigation"
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
