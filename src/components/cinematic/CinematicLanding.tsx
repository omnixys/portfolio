"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import styles from "./cinematic.module.css";
import EcosystemConstellation from "./EcosystemConstellation";

const platforms = [
  {
    index: "01",
    name: "Nexys",
    role: "Core platform layer",
    text: "The shared foundation for identity, trust, integration and the capabilities every platform can build on.",
  },
  {
    index: "02",
    name: "FinanXys",
    role: "Finance platform",
    text: "A unified system for accounts, transactions, payments and the financial relationships around them.",
  },
  {
    index: "03",
    name: "JourneyXys",
    role: "Travel platform",
    text: "Planning, comparison, booking and every moment of a journey, connected in one continuous system.",
  },
  {
    index: "04",
    name: "ConeXys",
    role: "Social platform",
    text: "Profiles, conversations and shared experiences designed to move naturally across the ecosystem.",
  },
];

const technologies = [
  ["GraphQL", "One typed language between platforms, interfaces and teams."],
  [
    "Microservices",
    "Independent domains that can evolve without breaking the whole.",
  ],
  ["Observability", "Every request, event and dependency remains visible."],
  ["Security", "Identity and trust are structural, never an afterthought."],
  ["Open Source", "The foundation stays inspectable, extensible and shared."],
];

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
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function CinematicLanding() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroVisualY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroVisualScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const heroCopyOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <main className={styles.page}>
      <div className={styles.ambient} aria-hidden="true" />
      <div className={styles.grain} aria-hidden="true" />

      <section ref={heroRef} className={styles.hero}>
        <motion.div
          className={styles.heroCopy}
          style={reducedMotion ? undefined : { opacity: heroCopyOpacity }}
        >
          <p className={styles.eyebrow}>
            Omnixys <span /> The platform ecosystem
          </p>
          <h1>
            A family of systems.
            <br />
            <em>One digital fabric.</em>
          </h1>
          <p className={styles.heroLead}>
            Omnixys connects independent platforms through a shared foundation.
            Each can evolve without becoming an island.
          </p>
          <div className={styles.heroActions}>
            <a href="#ecosystem" className={styles.primaryLink}>
              Enter the ecosystem <span>↓</span>
            </a>
            <Link href="/about/omnixys" className={styles.textLink}>
              Read the manifesto <span>↗</span>
            </Link>
          </div>
        </motion.div>

        <motion.div
          className={styles.heroVisual}
          style={
            reducedMotion
              ? undefined
              : { y: heroVisualY, scale: heroVisualScale }
          }
        >
          <EcosystemConstellation />
        </motion.div>

        <div className={styles.scrollCue}>
          <span />
          Scroll through the system
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.fabricChapter}`}>
        <Reveal className={styles.chapterHeading}>
          <p className={styles.chapterNumber}>Chapter 01 / The Fabric</p>
          <h2>
            Omnixys is not another app.
            <br />
            It is the space <em>between</em> them.
          </h2>
        </Reveal>
        <div className={styles.fabricStatement}>
          <Reveal>
            <p className={styles.largeStatement}>
              Modern life crosses finance, travel, identity and connection.
              Software rarely does.
            </p>
          </Reveal>
          <Reveal>
            <p className={styles.bodyCopy}>
              Omnixys is the ecosystem umbrella that lets specialized platforms
              remain independent while sharing a coherent architecture, identity
              and direction.
            </p>
          </Reveal>
        </div>
        <div className={styles.fabricLines} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.fragmentChapter}`}>
        <Reveal className={styles.chapterHeading}>
          <p className={styles.chapterNumber}>Chapter 02 / The fracture</p>
          <h2>
            Software grew by addition.
            <br />
            <em>Not by connection.</em>
          </h2>
        </Reveal>
        <div className={styles.fragmentGrid}>
          <div className={styles.fragmentVisual} aria-hidden="true">
            <span className={styles.fragmentA}>Identity</span>
            <span className={styles.fragmentB}>Finance</span>
            <span className={styles.fragmentC}>Travel</span>
            <span className={styles.fragmentD}>Social</span>
            <i />
            <i />
            <i />
          </div>
          <Reveal className={styles.fragmentCopy}>
            <p>
              Every new product creates another login, another data model,
              another isolated history.
            </p>
            <p>
              Omnixys begins with a different premise: systems should be
              designed as a family from the start.
            </p>
          </Reveal>
        </div>
      </section>

      <section
        id="ecosystem"
        className={`${styles.chapter} ${styles.ecosystemChapter}`}
      >
        <Reveal className={styles.chapterHeading}>
          <p className={styles.chapterNumber}>Chapter 03 / The ecosystem</p>
          <h2>
            One identity.
            <br />
            <em>Distinct worlds.</em>
          </h2>
        </Reveal>
        <div className={styles.ecosystemStage}>
          <div className={styles.ecosystemSticky}>
            <EcosystemConstellation compact />
          </div>
          <div className={styles.platformList}>
            {platforms.map((platform) => (
              <Reveal key={platform.name} className={styles.platformRow}>
                <div>
                  <span>{platform.index}</span>
                  <p>{platform.role}</p>
                </div>
                <h3>{platform.name}</h3>
                <p>{platform.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.nexysChapter}`}>
        <Reveal className={styles.chapterHeading}>
          <p className={styles.chapterNumber}>Chapter 04 / Built on Nexys</p>
          <h2>
            A foundation every platform
            <br />
            can trust.
          </h2>
        </Reveal>
        <div className={styles.nexysStage}>
          <div className={styles.nexysCore} aria-hidden="true">
            <div className={styles.nexysRingOne}>
              <span>Identity</span>
              <span>Trust</span>
            </div>
            <div className={styles.nexysRingTwo}>
              <span>Graph</span>
              <span>Events</span>
            </div>
            <strong>Nexys</strong>
            <small>Core platform layer</small>
          </div>
          <Reveal className={styles.nexysCopy}>
            <p className={styles.largeStatement}>
              Nexys carries what should never be rebuilt in isolation.
            </p>
            <p className={styles.bodyCopy}>
              Shared identity. Common contracts. Observable operations. Secure
              connections. A platform can focus on its domain because Nexys
              protects the coherence of the whole.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.technologyChapter}`}>
        <Reveal className={styles.chapterHeading}>
          <p className={styles.chapterNumber}>Chapter 05 / Technology</p>
          <h2>
            Architecture that keeps
            <br />
            possibility open.
          </h2>
        </Reveal>
        <div className={styles.technologyList}>
          {technologies.map(([name, text], index) => (
            <Reveal key={name} className={styles.technologyRow}>
              <span>0{index + 1}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={`${styles.chapter} ${styles.futureChapter}`}>
        <Reveal className={styles.chapterHeading}>
          <p className={styles.chapterNumber}>Chapter 06 / Future platforms</p>
          <h2>
            The family is designed
            <br />
            <em>to remain unfinished.</em>
          </h2>
        </Reveal>
        <div className={styles.futureOrbit} aria-hidden="true">
          <span>HealthXys</span>
          <span>CommerceXys</span>
          <strong>NextXys</strong>
          <span>LearningXys</span>
          <span>_____Xys</span>
        </div>
        <Reveal className={styles.futureCopy}>
          <p>
            Xys means systems. It is a promise that every new name represents a
            durable platform, not a temporary feature.
          </p>
        </Reveal>
      </section>

      <section className={styles.closing}>
        <Reveal>
          <p className={styles.eyebrow}>Chapter 07 / Join the ecosystem</p>
          <h2>
            Build the next system
            <br />
            <em>without rebuilding the world.</em>
          </h2>
          <div className={styles.closingActions}>
            <Link href="/about/omnixys" className={styles.primaryLink}>
              Explore the vision <span>↗</span>
            </Link>
            <a
              href="https://github.com/omnixys"
              className={styles.textLink}
              target="_blank"
              rel="noreferrer"
            >
              Open source on GitHub <span>↗</span>
            </a>
          </div>
        </Reveal>
        <footer className={styles.cinematicFooter}>
          <span>Omnixys</span>
          <span>Modular Thinking. Infinite Possibilities.</span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </section>
    </main>
  );
}
