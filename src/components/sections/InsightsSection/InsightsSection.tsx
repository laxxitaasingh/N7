import Image from "next/image";
import { insightsSection, type InsightArticle } from "@/lib/content";
import styles from "./InsightsSection.module.css";

export function InsightsSection() {
  const [featuredArticle, ...articles] = insightsSection.articles;

  return (
    <section id="resources" className={styles.section} aria-labelledby="insights-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="insights-title">{insightsSection.title}</h2>
          <a className={styles.insightsButton} href={insightsSection.cta.href}>
            {insightsSection.cta.label}
          </a>
        </div>

        <div className={styles.feed}>
          <InsightCard article={featuredArticle} featured />

          <div className={styles.cardGrid}>
            {articles.map((article, index) => (
              <InsightCard key={`${article.title}-${article.author}-${article.date}-${index}`} article={article} />
            ))}
          </div>

          <a className={styles.readAll} href={insightsSection.readAll.href}>
            {insightsSection.readAll.label}
            <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function InsightCard({ article, featured = false }: { article: InsightArticle; featured?: boolean }) {
  return (
    <article className={[styles.card, featured ? styles.featuredCard : ""].join(" ")}>
      {article.image ? (
        <Image
          className={styles.cardImage}
          src={article.image.src}
          alt={article.image.alt}
          width={article.image.width}
          height={article.image.height}
          sizes="(max-width: 720px) 100vw, 420px"
        />
      ) : null}

      <div className={styles.cardBody}>
        <p className={styles.category}>{article.category}</p>
        <h3>{article.title}</h3>
        <p className={styles.meta}>
          <span>{article.author}</span>
          <span>{article.date}</span>
        </p>
        <a className={styles.readMore} href={article.href}>
          Read More
        </a>
      </div>
    </article>
  );
}
