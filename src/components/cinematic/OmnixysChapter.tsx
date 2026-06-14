"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import styles from "./cinematicFollowUp.module.css";
import {
  OMNIXYS_CHAPTER_LABELS,
  OMNIXYS_CHAPTER_ORDER,
  OMNIXYS_CHAPTERS,
  type OmnixysChapterSlug,
} from "./omnixysChapters";

function Reveal({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function OmnixysChapter({
  chapter: chapterSlug,
}: {
  chapter: OmnixysChapterSlug;
}) {
  const chapter = OMNIXYS_CHAPTERS[chapterSlug];
  const chapterIndex = OMNIXYS_CHAPTER_ORDER.indexOf(chapterSlug);
  const previousSlug = OMNIXYS_CHAPTER_ORDER[chapterIndex - 1];
  const nextSlug = OMNIXYS_CHAPTER_ORDER[chapterIndex + 1];

  return (
    <main className={`${styles.followPage} ${styles.chapterPage}`}>
      <div className={styles.followAmbient} aria-hidden="true" />

      <header className={styles.chapterHero}>
        <Reveal className={styles.chapterHeroCopy}>
          <p className={styles.followEyebrow}>
            Omnixys Chapter {chapter.number} / {chapter.eyebrow}
          </p>
          <h1>{chapter.title}</h1>
          <p className={styles.chapterLead}>{chapter.lead}</p>
        </Reveal>

        <div className={styles.chapterRailVisual} aria-hidden="true">
          <div className={styles.railCore}>
            <span>Omnixys</span>
            <small>Ecosystem umbrella</small>
          </div>
          <div className={styles.railLine} />
          {chapter.rail.map((item, index) => (
            <div className={styles.railNode} key={item}>
              <span>0{index + 1}</span>
              <strong>{item}</strong>
            </div>
          ))}
        </div>
      </header>

      <nav className={styles.chapterIndex} aria-label="Omnixys chapters">
        <Link href="/about/omnixys">Manifesto</Link>
        {OMNIXYS_CHAPTER_ORDER.map((slug) => (
          <Link
            key={slug}
            href={`/about/omnixys/${slug}`}
            aria-current={slug === chapterSlug ? "page" : undefined}
          >
            <span>{OMNIXYS_CHAPTERS[slug].number}</span>
            {OMNIXYS_CHAPTER_LABELS[slug]}
          </Link>
        ))}
      </nav>

      <section className={styles.chapterThesis}>
        <Reveal>
          <p className={styles.followEyebrow}>The Premise</p>
          <h2>{chapter.thesis}</h2>
          <p className={styles.thesisDetail}>{chapter.thesisDetail}</p>
        </Reveal>
      </section>

      <section className={styles.principleSection}>
        <Reveal className={styles.sectionHeading}>
          <p className={styles.followEyebrow}>Operating Principles</p>
          <h2>The idea becomes real through decisions.</h2>
        </Reveal>

        <div className={styles.principleRail}>
          {chapter.principles.map((principle, index) => (
            <Reveal className={styles.principleLine} key={principle.title}>
              <span>0{index + 1}</span>
              <p className={styles.principleSignal}>{principle.signal}</p>
              <h3>{principle.title}</h3>
              <p className={styles.principleText}>{principle.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.focusSection}>
        <div className={styles.focusGlow} aria-hidden="true" />
        <Reveal className={styles.focusCopy}>
          <p className={styles.followEyebrow}>{chapter.focusEyebrow}</p>
          <h2>{chapter.focusTitle}</h2>
          <p className={styles.focusDescription}>{chapter.focusText}</p>
        </Reveal>

        <div className={styles.focusSystem}>
          <div className={styles.focusSpine} aria-hidden="true" />
          {chapter.focusPoints.map((point, index) => (
            <Reveal className={styles.focusPoint} key={point}>
              <span>{index + 1}</span>
              <p>{point}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.chapterClosing}>
        <Reveal>
          <p className={styles.followEyebrow}>Closing Signal</p>
          <h2>{chapter.closing}</h2>
        </Reveal>

        <div className={styles.chapterActions}>
          {previousSlug ? (
            <Link href={`/about/omnixys/${previousSlug}`}>
              <span>Previous chapter</span>
              {OMNIXYS_CHAPTER_LABELS[previousSlug]}
            </Link>
          ) : (
            <Link href="/about/omnixys">
              <span>Previous chapter</span>
              Manifesto
            </Link>
          )}
          {nextSlug ? (
            <Link href={`/about/omnixys/${nextSlug}`}>
              <span>Next chapter</span>
              {OMNIXYS_CHAPTER_LABELS[nextSlug]}
            </Link>
          ) : (
            <Link href="/about/me/contact">
              <span>Continue</span>
              Start a conversation
            </Link>
          )}
        </div>
      </section>
    </main>
  );
}
