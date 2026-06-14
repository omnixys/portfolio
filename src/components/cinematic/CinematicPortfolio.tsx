"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ctaLabelByDomain, PROJECTS } from "@/constants/projects";
import styles from "./cinematicFollowUp.module.css";

const capabilities = [
  {
    signal: "Systems",
    title: "Architecture before implementation",
    text: "Domain boundaries, contracts and operational reality shape the solution before framework choices do.",
  },
  {
    signal: "Platforms",
    title: "Products designed to keep evolving",
    text: "The work connects frontend experience, backend responsibility and the foundation required to operate both.",
  },
  {
    signal: "Interfaces",
    title: "Complexity made legible",
    text: "Interaction design is treated as part of the system, not a visual layer applied after it.",
  },
  {
    signal: "Delivery",
    title: "Quality carried into production",
    text: "Automation, observability and security are included in the engineering decision, not deferred to another phase.",
  },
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
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function CinematicPortfolio() {
  return (
    <main className={`${styles.followPage} ${styles.portfolioPage}`}>
      <div className={styles.followAmbient} aria-hidden="true" />

      <header className={styles.portfolioHero}>
        <Reveal className={styles.portfolioHeroCopy}>
          <p className={styles.followEyebrow}>Selected Engineering Work</p>
          <h1>
            Systems with a reason
            <br />
            to exist.
          </h1>
          <p>
            A portfolio of platform foundations, domain products and interfaces
            shaped around clear ownership, durable architecture and useful
            experiences.
          </p>
          <div className={styles.portfolioHeroLinks}>
            <a href="#selected-work">Explore selected work</a>
            <Link href="/about/me/contact">Start a conversation</Link>
          </div>
        </Reveal>

        <div className={styles.portfolioSystem} aria-hidden="true">
          <div className={styles.portfolioSystemCore}>
            <strong>Engineering</strong>
            <span>Architecture + Product + Interface</span>
          </div>
          <div className={styles.portfolioOrbit}>
            <span>Systems</span>
            <span>Platforms</span>
            <span>Products</span>
            <span>Experiences</span>
          </div>
        </div>
      </header>

      <section className={styles.portfolioIntro}>
        <Reveal>
          <p className={styles.followEyebrow}>The Practice</p>
          <h2>
            The project is never only
            <br />
            the interface.
          </h2>
        </Reveal>
        <Reveal className={styles.portfolioIntroCopy}>
          <p>
            Each case study begins with the structure behind the experience: the
            domain, the decisions it owns, the contracts it exposes and the way
            it behaves in production.
          </p>
          <div>
            <span>01 / Platform foundations</span>
            <span>02 / Applied domain systems</span>
            <span>03 / Interface experiments</span>
          </div>
        </Reveal>
      </section>

      <section id="selected-work" className={styles.portfolioProjects}>
        <Reveal className={styles.portfolioSectionHeading}>
          <p className={styles.followEyebrow}>Selected Work</p>
          <h2>Five systems. Five distinct responsibilities.</h2>
        </Reveal>

        <div className={styles.caseStudyList}>
          {PROJECTS.map((project, index) => (
            <Reveal className={styles.caseStudy} key={project.id}>
              <div className={styles.caseStudyMeta}>
                <span>0{index + 1}</span>
                <p>{project.domain}</p>
              </div>
              <div className={styles.caseStudyVisual} aria-hidden="true">
                <span>{project.domain}</span>
                <strong>{project.title}</strong>
                <div />
              </div>
              <div className={styles.caseStudyCopy}>
                <p>
                  {index === 0
                    ? "Omnixys ecosystem foundation"
                    : "Applied domain system"}
                </p>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <Link href={project.link}>
                  {ctaLabelByDomain[project.domain]} <span>↗</span>
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.portfolioCapabilities}>
        <Reveal className={styles.portfolioSectionHeading}>
          <p className={styles.followEyebrow}>Engineering Focus</p>
          <h2>One practice across every layer.</h2>
        </Reveal>

        <div className={styles.capabilityRail}>
          {capabilities.map((capability, index) => (
            <Reveal className={styles.capabilityLine} key={capability.title}>
              <span>0{index + 1}</span>
              <p className={styles.capabilitySignal}>{capability.signal}</p>
              <h3>{capability.title}</h3>
              <p className={styles.capabilityText}>{capability.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.portfolioClosing}>
        <Reveal>
          <p className={styles.followEyebrow}>The Next System</p>
          <h2>Have a complex idea that needs a clear architecture?</h2>
          <div className={styles.portfolioClosingLinks}>
            <Link href="/about/me/contact">Start a conversation</Link>
            <Link href="/about/me/about">Explore my background</Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
