import { HeroArtwork } from "./HeroArtwork";
import { TrustedBy } from "./TrustedBy";
import { heroContent, partnerLogos } from "@/lib/content";
import styles from "./BankingHero.module.css";

export function BankingHero() {
  return (
    <section className={styles.shell} aria-label="Modern banking hero">
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.copy}>
          <h1 id="hero-title">{heroContent.title}</h1>
          <p>{heroContent.description}</p>
          <div className={styles.actions} aria-label="Primary actions">
            {heroContent.actions.map((action) => (
              <a
                key={action.label}
                className={[
                  styles.button,
                  action.variant === "primary" ? styles.primaryButton : styles.secondaryButton,
                ].join(" ")}
                href={action.href}
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>

        <HeroArtwork />
        <TrustedBy logos={partnerLogos} />
      </section>
    </section>
  );
}
