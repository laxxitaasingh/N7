import Image from "next/image";
import { footerContent } from "@/lib/content";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer} aria-labelledby="footer-title">
      <h2 id="footer-title" className={styles.srOnly}>
        N7 footer
      </h2>

      <div className={styles.inner}>
        <div className={styles.brandColumn}>
          <Image
            className={styles.logo}
            src={footerContent.logo.src}
            alt={footerContent.logo.alt}
            width={footerContent.logo.width}
            height={footerContent.logo.height}
            sizes="(max-width: 720px) 220px, 440px"
          />
        </div>

        <div className={styles.contentColumn}>
          <div className={styles.locations} aria-label="Office locations">
            {footerContent.locations.map((location) => (
              <address key={`${location.city}-${location.address}`} className={styles.location}>
                <strong>{location.city}</strong>
                <span>{location.address}</span>
              </address>
            ))}
          </div>

          <nav className={styles.linkGroups} aria-label="Footer navigation">
            {footerContent.groups.map((group) => (
              <div key={group.title} className={styles.linkGroup}>
                <h3>{group.title}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={`${group.title}-${link.label}`}>
                      <a href={link.href}>
                        <span>{link.label}</span>
                        <span className={styles.arrow} aria-hidden="true">
                          -&gt;
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <p className={styles.copyright}>{footerContent.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
