"use client";

import { motion, useReducedMotion } from "framer-motion";
import styles from "./cinematic.module.css";

type EcosystemConstellationProps = {
  compact?: boolean;
};

const platforms = [
  {
    name: "FinanXys",
    role: "Finance",
    className: styles.nodeFinance,
  },
  {
    name: "JourneyXys",
    role: "Travel",
    className: styles.nodeJourney,
  },
  {
    name: "ConeXys",
    role: "Social",
    className: styles.nodeSocial,
  },
];

export default function EcosystemConstellation({
  compact = false,
}: EcosystemConstellationProps) {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className={`${styles.constellation} ${compact ? styles.constellationCompact : ""}`}
      role="img"
      aria-label="Omnixys ecosystem: Nexys connects FinanXys, JourneyXys and ConeXys."
    >
      <div className={styles.constellationGlow} />

      <svg
        className={styles.constellationLines}
        viewBox="0 0 1000 760"
        aria-hidden="true"
      >
        <ellipse cx="500" cy="380" rx="390" ry="275" />
        <ellipse cx="500" cy="380" rx="255" ry="180" />
        <path d="M500 380 C390 280 290 245 196 210" />
        <path d="M500 380 C650 270 746 245 823 207" />
        <path d="M500 380 C500 500 500 570 500 647" />
      </svg>

      <div className={styles.ecosystemHalo}>
        <span>Omnixys</span>
        <small>Ecosystem</small>
      </div>

      <motion.div
        className={styles.coreNode}
        animate={
          reducedMotion
            ? undefined
            : {
                boxShadow: [
                  "0 0 34px rgba(151, 113, 255, 0.22)",
                  "0 0 78px rgba(151, 113, 255, 0.42)",
                  "0 0 34px rgba(151, 113, 255, 0.22)",
                ],
              }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <span>Nexys</span>
        <small>Core layer</small>
      </motion.div>

      {platforms.map((platform, index) => (
        <motion.div
          key={platform.name}
          className={`${styles.platformNode} ${platform.className}`}
          animate={
            reducedMotion
              ? undefined
              : {
                  y: [0, index % 2 === 0 ? -7 : 7, 0],
                }
          }
          transition={{
            duration: 6 + index,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.7,
          }}
        >
          <span>{platform.name}</span>
          <small>{platform.role}</small>
        </motion.div>
      ))}

      <div className={styles.signalDot} />
      <div className={`${styles.signalDot} ${styles.signalDotTwo}`} />
      <div className={`${styles.signalDot} ${styles.signalDotThree}`} />
    </div>
  );
}
