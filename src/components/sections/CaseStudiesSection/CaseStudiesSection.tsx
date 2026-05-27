"use client";

import Image from "next/image";
import { useState } from "react";
import { caseStudiesSection, type CaseStudy } from "@/lib/content";
import styles from "./CaseStudiesSection.module.css";

export function CaseStudiesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const studies = caseStudiesSection.studies;
  const activeStudy = studies[activeIndex];

  const move = (direction: 1 | -1) => {
    setActiveIndex((currentIndex) => (currentIndex + direction + studies.length) % studies.length);
  };

  return (
    <section id="case-studies" className={styles.section} aria-labelledby="case-studies-title">
      <div className={styles.inner}>
        <h2 id="case-studies-title">{caseStudiesSection.title}</h2>

        <div className={styles.carousel} aria-live="polite">
          <CaseStudyCard key={activeIndex} study={activeStudy} />
        </div>

        <div className={styles.footer}>
          <div className={styles.controls} aria-label="Case study carousel controls">
            <button className={styles.arrowButton} type="button" aria-label="Previous case study" onClick={() => move(-1)}>
              <span aria-hidden="true">-&lt;</span>
            </button>

            <div className={styles.dots} aria-label="Case study slides">
              {studies.map((study, index) => (
                <button
                  key={`${study.title}-${index}-dot`}
                  className={[styles.dot, index === activeIndex ? styles.activeDot : ""].join(" ")}
                  type="button"
                  aria-label={`Show case study ${index + 1}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>

            <button className={styles.arrowButton} type="button" aria-label="Next case study" onClick={() => move(1)}>
              <span aria-hidden="true">-&gt;</span>
            </button>
          </div>

          <a className={styles.viewAll} href={caseStudiesSection.viewAll.href}>
            {caseStudiesSection.viewAll.label}
            <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className={styles.card}>
      <Image
        className={styles.cardImage}
        src={study.image.src}
        alt={study.image.alt}
        width={study.image.width}
        height={study.image.height}
        sizes="(max-width: 720px) 88vw, 420px"
      />

      <div className={styles.cardBody}>
        <p className={styles.category}>{study.category}</p>
        <h3>{study.title}</h3>
        {study.author && study.date ? (
          <p className={styles.meta}>
            <span>{study.author}</span>
            <span>{study.date}</span>
          </p>
        ) : null}
        {study.brand ? (
          <Image
            className={styles.brand}
            src={study.brand.src}
            alt={study.brand.alt}
            width={study.brand.width}
            height={study.brand.height}
            sizes="112px"
          />
        ) : null}
        <a className={styles.readMore} href={study.href}>
          Read More
        </a>
      </div>
    </article>
  );
}
