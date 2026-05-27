import Image from "next/image";
import { solutionCards, solutionsContent } from "@/lib/content";
import styles from "./SolutionsSection.module.css";

export function SolutionsSection() {
  return (
    <section className={styles.section} id="solutions" aria-labelledby="solutions-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="solutions-title">{solutionsContent.title}</h2>
          <a className={styles.demoButton} href={solutionsContent.cta.href}>
            {solutionsContent.cta.label}
          </a>
        </div>

        <div className={styles.cards} aria-label="Banking solutions">
          {solutionCards.map((solution) => (
            <article
              key={solution.title}
              className={[
                styles.card,
                solution.layout === "lowerCenter" ? styles.lowerCenter : "",
              ].join(" ")}
            >
              <div className={styles.iconRow}>
                <Image
                  className={styles.icon}
                  src={solution.icon.src}
                  alt={solution.icon.alt}
                  width={solution.icon.width}
                  height={solution.icon.height}
                  sizes="58px"
                />
                {solution.eyebrow ? <span className={styles.eyebrow}>{solution.eyebrow}</span> : null}
              </div>
              <h3>{solution.title}</h3>
              <p>{solution.description}</p>
              <a className={styles.learnMore} href={solution.href}>
                Learn More
                <span aria-hidden="true">-&gt;</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
