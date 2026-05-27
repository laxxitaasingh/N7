import Image from "next/image";
import { bankingOperationsFeature } from "@/lib/content";
import styles from "./BankingOperationsFeature.module.css";

export function BankingOperationsFeature() {
  const firstColumn = bankingOperationsFeature.benefits.slice(0, 5);
  const secondColumn = bankingOperationsFeature.benefits.slice(5);

  return (
    <section className={styles.section} aria-labelledby="operations-title">
      <div className={styles.inner}>
        <div className={styles.dashboardFrame}>
          <Image
            className={styles.dashboard}
            src={bankingOperationsFeature.dashboard.src}
            alt={bankingOperationsFeature.dashboard.alt}
            width={bankingOperationsFeature.dashboard.width}
            height={bankingOperationsFeature.dashboard.height}
            sizes="(max-width: 720px) 92vw, 690px"
          />
        </div>

        <div className={styles.copy}>
          <h2 id="operations-title">{bankingOperationsFeature.title}</h2>
          <p className={styles.eyebrow}>{bankingOperationsFeature.eyebrow}</p>
          <div className={styles.benefits} aria-label="Core banking benefits">
            <BenefitList items={firstColumn} />
            <BenefitList items={secondColumn} />
          </div>
        </div>
      </div>
    </section>
  );
}

function BenefitList({ items }: { items: string[] }) {
  return (
    <ul className={styles.benefitList}>
      {items.map((item) => (
        <li key={item}>
          <span className={styles.check} aria-hidden="true">
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
