import { navigationItems } from "@/lib/content";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.logo} href="/" aria-label="N7 home">
          N7
        </a>

        <nav className={styles.nav} aria-label="Main navigation">
          {navigationItems.map((item) => (
            <a key={item.label} className={styles.navLink} href={item.href}>
              <span>{item.label}</span>
              {item.hasDropdown ? <span className={styles.chevron} aria-hidden="true" /> : null}
            </a>
          ))}
        </nav>

        <a className={styles.demoButton} href="#request-demo">
          Request Demo
        </a>
      </div>
    </header>
  );
}
