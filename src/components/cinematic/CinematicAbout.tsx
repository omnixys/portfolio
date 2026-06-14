"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import styles from "./cinematic.module.css";
import EcosystemConstellation from "./EcosystemConstellation";
import {
  OMNIXYS_CHAPTER_LABELS,
  OMNIXYS_CHAPTER_ORDER,
  OMNIXYS_CHAPTERS,
} from "./omnixysChapters";

const principles = [
  {
    index: "I",
    title: "Modular Thinking",
    text: "A system earns freedom when its boundaries are clear. Each platform owns its domain, its evolution and its decisions.",
  },
  {
    index: "II",
    title: "Infinite Possibilities",
    text: "A coherent foundation does not limit what comes next. It makes the next platform possible without weakening the ones before it.",
  },
];

const family = [
  [
    "Nexys",
    "The foundation",
    "The shared core that keeps identity, trust and integration coherent.",
  ],
  [
    "FinanXys",
    "The financial system",
    "A home for the movement, meaning and stewardship of money.",
  ],
  [
    "JourneyXys",
    "The journey system",
    "Travel understood as one continuous experience, not a chain of bookings.",
  ],
  [
    "ConeXys",
    "The social system",
    "A place for identity, conversation and connection across the wider ecosystem.",
  ],
];

function ManifestReveal({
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
      initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.24 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function CinematicAbout() {
  return (
    <main className={`${styles.page} ${styles.aboutPage}`}>
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      <section className={styles.manifestHero}>
        <ManifestReveal className={styles.manifestHeroCopy}>
          <p className={styles.eyebrow}>The Omnixys Manifesto</p>
          <h1>
            Technology should feel
            <br />
            like <em>one world.</em>
          </h1>
          <p>
            Omnixys exists to turn fragmented digital experiences into a family
            of systems that can grow together.
          </p>
        </ManifestReveal>
        <div className={styles.manifestVisual}>
          <EcosystemConstellation compact />
        </div>
      </section>

      <section className={styles.manifestStatement}>
        <ManifestReveal>
          <p className={styles.chapterNumber}>The Vision</p>
          <h2>
            We do not believe the future belongs to one enormous platform.
          </h2>
          <h2 className={styles.mutedStatement}>
            It belongs to many purposeful systems, connected by a foundation
            they can trust.
          </h2>
        </ManifestReveal>
      </section>

      <section className={styles.manifestSection}>
        <ManifestReveal className={styles.manifestIntro}>
          <p className={styles.chapterNumber}>The Philosophy</p>
          <h2>Structure creates freedom.</h2>
          <p>
            Omnixys separates what must evolve independently and connects what
            should never feel fragmented.
          </p>
        </ManifestReveal>
        <div className={styles.principleGrid}>
          {principles.map((principle) => (
            <ManifestReveal key={principle.title} className={styles.principle}>
              <span>{principle.index}</span>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </ManifestReveal>
          ))}
        </div>
      </section>

      <section className={`${styles.manifestSection} ${styles.namingSection}`}>
        <ManifestReveal className={styles.manifestIntro}>
          <p className={styles.chapterNumber}>The Xys Principle</p>
          <h2>A name for systems built to last.</h2>
        </ManifestReveal>
        <ManifestReveal className={styles.namingDisplay}>
          <span className={styles.namingStem}>Journey</span>
          <span className={styles.namingSuffix}>Xys</span>
          <div>
            <strong>pronounced "sys"</strong>
            <p>
              A visible signature for every platform-level system in the Omnixys
              family.
            </p>
          </div>
        </ManifestReveal>
      </section>

      <section className={styles.manifestSection}>
        <ManifestReveal className={styles.manifestIntro}>
          <p className={styles.chapterNumber}>The Ecosystem</p>
          <h2>Different purposes. Shared direction.</h2>
        </ManifestReveal>
        <div className={styles.familyList}>
          {family.map(([name, role, text], index) => (
            <ManifestReveal key={name} className={styles.familyRow}>
              <span>0{index + 1}</span>
              <div>
                <p>{role}</p>
                <h3>{name}</h3>
              </div>
              <p>{text}</p>
            </ManifestReveal>
          ))}
        </div>
      </section>

      <section
        className={`${styles.manifestSection} ${styles.architectureManifest}`}
      >
        <ManifestReveal className={styles.manifestIntro}>
          <p className={styles.chapterNumber}>The Architecture</p>
          <h2>The technology follows the idea.</h2>
          <p>
            GraphQL creates a common language. Domain boundaries preserve
            independence. Events carry change. Observability keeps the whole
            legible. Security establishes trust at every connection.
          </p>
        </ManifestReveal>
        <div className={styles.architectureWords} aria-hidden="true">
          <span>Graph</span>
          <span>Domains</span>
          <span>Events</span>
          <span>Trust</span>
          <span>Signals</span>
        </div>
      </section>

      <section className={styles.manifestSection}>
        <ManifestReveal className={styles.manifestIntro}>
          <p className={styles.chapterNumber}>The Chapters</p>
          <h2>Follow the system deeper.</h2>
          <p>
            Each chapter examines one part of the ecosystem without losing sight
            of the platform family around it.
          </p>
        </ManifestReveal>
        <div className={styles.chapterDirectory}>
          {OMNIXYS_CHAPTER_ORDER.map((slug) => (
            <ManifestReveal key={slug}>
              <Link
                href={`/about/omnixys/${slug}`}
                className={styles.chapterDirectoryRow}
              >
                <span>{OMNIXYS_CHAPTERS[slug].number}</span>
                <h3>{OMNIXYS_CHAPTER_LABELS[slug]}</h3>
                <p>{OMNIXYS_CHAPTERS[slug].lead}</p>
                <strong>↗</strong>
              </Link>
            </ManifestReveal>
          ))}
        </div>
      </section>

      <section className={styles.manifestClosing}>
        <ManifestReveal>
          <p className={styles.chapterNumber}>The Future</p>
          <h2>
            Omnixys is a foundation for platforms that have not been imagined
            yet.
          </h2>
          <p>
            The ecosystem will grow. Its principles should not need to change.
          </p>
          <div className={styles.closingActions}>
            <Link href="/" className={styles.primaryLink}>
              Return to the ecosystem <span>↗</span>
            </Link>
            <Link
              href="/about/omnixys/architecture"
              className={styles.textLink}
            >
              Explore the architecture <span>↗</span>
            </Link>
          </div>
        </ManifestReveal>
      </section>
    </main>
  );
}
