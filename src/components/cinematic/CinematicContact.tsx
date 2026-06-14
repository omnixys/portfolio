"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useRef, useState } from "react";
import { Checkmark } from "@/components/ui/Checkmark";
import TypingWord from "@/components/ui/typo/TypingWord";
import styles from "./cinematicFollowUp.module.css";

const typingWords = [
  "systems",
  "platforms",
  "interfaces",
  "experiences",
  "architecture",
  "automation",
  "products",
];

const contactSignals = [
  {
    label: "Email",
    detail: "Direct, asynchronous, considered",
    href: "mailto:mifwebchain@gmail.com",
  },
  {
    label: "Omnixys on GitHub",
    detail: "Explore the ecosystem engineering",
    href: "https://github.com/omnixys",
  },
  {
    label: "Caleb on GitHub",
    detail: "Code, experiments and current work",
    href: "https://github.com/caleb-script",
  },
];

export default function CinematicContact() {
  const reducedMotion = useReducedMotion();
  const [success, setSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  const sendEmail = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSuccess(false);

    window.setTimeout(() => {
      setSuccess(true);
      formRef.current?.reset();
    }, 800);
  };

  return (
    <main className={`${styles.followPage} ${styles.contactPage}`}>
      <div className={styles.followAmbient} aria-hidden="true" />

      <section className={styles.contactStage}>
        <motion.div
          className={styles.contactIntro}
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className={styles.followEyebrow}>Open Channel / Contact</p>
          <h1>Let&apos;s build</h1>
          <TypingWord
            words={typingWords}
            typingSpeed={105}
            deletingSpeed={55}
            pauseAfterType={1550}
            pauseAfterDelete={420}
            className={styles.contactTypingWord}
            sx={{
              mt: 0.2,
              fontSize: {
                xs: "clamp(2.75rem, 15vw, 4.9rem)",
                sm: "clamp(3.6rem, 7vw, 8rem)",
              },
              fontWeight: 500,
              letterSpacing: "-0.072em",
              lineHeight: 0.98,
            }}
          />
          <p className={styles.contactLead}>
            Bring the difficult part: a fragmented workflow, a platform idea or
            a product that needs a stronger technical foundation.
          </p>

          <div className={styles.contactSignalList}>
            {contactSignals.map((signal, index) => (
              <a
                key={signal.label}
                href={signal.href}
                target={signal.href.startsWith("http") ? "_blank" : undefined}
                rel={signal.href.startsWith("http") ? "noreferrer" : undefined}
              >
                <span>0{index + 1}</span>
                <div>
                  <strong>{signal.label}</strong>
                  <small>{signal.detail}</small>
                </div>
                <i>↗</i>
              </a>
            ))}
          </div>
        </motion.div>

        <motion.form
          ref={formRef}
          onSubmit={sendEmail}
          className={styles.contactForm}
          initial={reducedMotion ? false : { opacity: 0, y: 30 }}
          animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: reducedMotion ? 0 : 0.12 }}
        >
          <div className={styles.contactFormHeader}>
            <p className={styles.followEyebrow}>Project Signal</p>
            <h2>Describe what should become clearer.</h2>
            <p className={styles.contactFormDescription}>
              No automated sales funnel. Just enough context to begin a useful
              technical conversation.
            </p>
          </div>

          <label>
            <span>Your email</span>
            <input
              name="user_email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>

          <label>
            <span>What are you building?</span>
            <textarea
              name="user_message"
              rows={7}
              placeholder="The system, the current constraint and what a better outcome would look like..."
              required
            />
          </label>

          <button type="submit">
            Send project signal <span>↗</span>
          </button>

          {success && (
            <motion.div
              className={styles.contactSuccess}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            >
              <Checkmark />
              <p>Message captured. The channel is open.</p>
            </motion.div>
          )}

          <p className={styles.contactPrivacy}>
            Prefer another route? Use the direct email channel or review the{" "}
            <Link href="/about/me/portfolio">selected work</Link> first.
          </p>
        </motion.form>
      </section>
    </main>
  );
}
