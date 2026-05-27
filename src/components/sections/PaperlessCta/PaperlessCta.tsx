import Image from "next/image";
import { paperlessCta } from "@/lib/content";
import styles from "./PaperlessCta.module.css";

type PaperlessCtaProps = {
  variant?: "standalone" | "embedded";
  titleId?: string;
};

export function PaperlessCta({ variant = "standalone", titleId }: PaperlessCtaProps) {
  const headingId = titleId ?? `paperless-title-${variant}`;

  return (
    <section
      className={[styles.section, variant === "embedded" ? styles.embedded : ""].join(" ")}
      aria-labelledby={headingId}
    >
      <div className={styles.card}>
        <Image
          className={styles.leftWatermark}
          src={paperlessCta.watermark.src}
          alt={paperlessCta.watermark.alt}
          width={paperlessCta.watermark.width}
          height={paperlessCta.watermark.height}
          sizes="(max-width: 720px) 110vw, 760px"
          aria-hidden="true"
        />
        <Image
          className={styles.rightWatermark}
          src={paperlessCta.watermark.src}
          alt={paperlessCta.watermark.alt}
          width={paperlessCta.watermark.width}
          height={paperlessCta.watermark.height}
          sizes="(max-width: 720px) 120vw, 870px"
          aria-hidden="true"
        />

        <div className={styles.copy}>
          <h2 id={headingId}>{paperlessCta.title}</h2>
          <p>{paperlessCta.description}</p>
        </div>

        <div className={styles.actions} aria-label="Paperless CTA actions">
          <a className={styles.secondaryButton} href={paperlessCta.actions.contact.href}>
            {paperlessCta.actions.contact.label}
          </a>
          <a className={styles.primaryButton} href={paperlessCta.actions.demo.href}>
            {paperlessCta.actions.demo.label}
          </a>
        </div>
      </div>
    </section>
  );
}
