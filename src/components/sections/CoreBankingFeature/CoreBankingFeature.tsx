import Image from "next/image";
import { coreBankingFeature } from "@/lib/content";
import styles from "./CoreBankingFeature.module.css";

export function CoreBankingFeature() {
  return (
    <section className={styles.section} aria-labelledby="core-banking-title">
      <Image
        className={styles.watermark}
        src={coreBankingFeature.watermark.src}
        alt={coreBankingFeature.watermark.alt}
        width={coreBankingFeature.watermark.width}
        height={coreBankingFeature.watermark.height}
        sizes="(max-width: 720px) 135vw, 958px"
        aria-hidden="true"
      />

      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 id="core-banking-title">{coreBankingFeature.title}</h2>
          <p>{coreBankingFeature.description}</p>
          <a className={styles.demoButton} href={coreBankingFeature.actions.demo.href}>
            {coreBankingFeature.actions.demo.label}
          </a>
          <a className={styles.learnMore} href={coreBankingFeature.actions.learnMore.href}>
            {coreBankingFeature.actions.learnMore.label}
            <span aria-hidden="true">-&gt;</span>
          </a>
        </div>

        <div className={styles.dashboardFrame}>
          <Image
            className={styles.dashboard}
            src={coreBankingFeature.dashboard.src}
            alt={coreBankingFeature.dashboard.alt}
            width={coreBankingFeature.dashboard.width}
            height={coreBankingFeature.dashboard.height}
            sizes="(max-width: 720px) 92vw, 740px"
          />
        </div>
      </div>
    </section>
  );
}
