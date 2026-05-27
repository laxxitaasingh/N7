import Image from "next/image";
import { PaperlessCta } from "@/components/sections/PaperlessCta";
import { digitalBankingFeature } from "@/lib/content";
import styles from "./DigitalBankingFeature.module.css";

export function DigitalBankingFeature() {
  const [regulatory, legacy, branches] = digitalBankingFeature.featureBlocks;

  return (
    <section className={styles.section} aria-labelledby="digital-banking-title">
      <div className={styles.marquee} aria-label="N7 banking announcement">
        <div className={styles.marqueeTrack}>
          <MarqueeItems />
          <MarqueeItems ariaHidden />
        </div>
      </div>

      <div className={styles.canvas}>
        <div className={styles.intro}>
          <h2 id="digital-banking-title">{digitalBankingFeature.title}</h2>
          <p>{digitalBankingFeature.description}</p>
          <a className={styles.demoButton} href={digitalBankingFeature.actions.demo.href}>
            {digitalBankingFeature.actions.demo.label}
          </a>
          <a className={styles.learnMore} href={digitalBankingFeature.actions.learnMore.href}>
            {digitalBankingFeature.actions.learnMore.label}
            <span aria-hidden="true">-&gt;</span>
          </a>
        </div>

        <Image
          className={styles.phoneHome}
          src={digitalBankingFeature.phones.home.src}
          alt={digitalBankingFeature.phones.home.alt}
          width={digitalBankingFeature.phones.home.width}
          height={digitalBankingFeature.phones.home.height}
          sizes="(max-width: 720px) 48vw, 260px"
        />
        <FeatureCopy className={styles.regulatory} block={regulatory} />

        <FeatureCopy className={styles.legacy} block={legacy} />
        <Image
          className={styles.phoneCard}
          src={digitalBankingFeature.phones.card.src}
          alt={digitalBankingFeature.phones.card.alt}
          width={digitalBankingFeature.phones.card.width}
          height={digitalBankingFeature.phones.card.height}
          sizes="(max-width: 720px) 48vw, 260px"
        />

        <Image
          className={styles.phoneProfile}
          src={digitalBankingFeature.phones.profile.src}
          alt={digitalBankingFeature.phones.profile.alt}
          width={digitalBankingFeature.phones.profile.width}
          height={digitalBankingFeature.phones.profile.height}
          sizes="(max-width: 720px) 48vw, 260px"
        />
        <FeatureCopy className={styles.branches} block={branches} />

        <div className={styles.cta}>
          <PaperlessCta variant="embedded" />
        </div>
      </div>
    </section>
  );
}

function MarqueeItems({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div className={styles.marqueeGroup} aria-hidden={ariaHidden ? "true" : undefined}>
      {digitalBankingFeature.marquee.map((item, index) => (
        <span key={`${item}-${index}`} className={styles.marqueeItem}>
          {item === "*" ? (
            <span className={styles.star} aria-hidden="true" />
          ) : (
            <span
              className={[
                item === "N7" || item === "CB7" ? styles.brandWord : "",
                item === "👋" ? styles.hand : "",
              ].join(" ")}
            >
              {item}
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

type FeatureBlock = (typeof digitalBankingFeature.featureBlocks)[number];

function FeatureCopy({ block, className }: { block: FeatureBlock; className: string }) {
  return (
    <article className={[styles.featureCopy, className].join(" ")}>
      <h3>{block.title}</h3>
      <p>{block.description}</p>
      <ul>
        {block.bullets.map((bullet) => (
          <li key={bullet}>
            <span className={styles.check} aria-hidden="true">
              ✓
            </span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
