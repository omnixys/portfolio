"use client";

import { Backdrop, Box, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

type OmnixysLoaderProps = {
  onComplete: () => void;
};

type PlatformKey = "nexys" | "finanxys" | "journeyxys" | "conexys";

type PlatformNode = {
  key: PlatformKey;
  label: string;
  x: number;
  y: number;
  activeAt: number;
  status: string;
};

const CINEMATIC_EASE = [0.22, 1, 0.36, 1] as const;
const SINGULARITY_EASE = [0.83, 0, 0.17, 1] as const;

const VIEWBOX_SIZE = 520;
const CENTER = 260;
const CORE_RADIUS = 82;

const PLATFORM_NODES: PlatformNode[] = [
  { key: "nexys", label: "Nexys", x: 260, y: 72, activeAt: 12, status: "Connecting Nexys" },
  { key: "finanxys", label: "FinanXys", x: 438, y: 260, activeAt: 34, status: "Loading FinanXys" },
  { key: "journeyxys", label: "JourneyXys", x: 260, y: 448, activeAt: 56, status: "Loading JourneyXys" },
  { key: "conexys", label: "ConeXys", x: 82, y: 260, activeAt: 78, status: "Loading ConeXys" },
];

function getLineStart(node: PlatformNode) {
  const dx = node.x - CENTER;
  const dy = node.y - CENTER;
  const length = Math.sqrt(dx * dx + dy * dy);

  if (length === 0) {
    return { x: CENTER, y: CENTER };
  }

  return {
    x: CENTER + (dx / length) * CORE_RADIUS,
    y: CENTER + (dy / length) * CORE_RADIUS,
  };
}

function getStatus(progress: number) {
  if (progress >= 96) return "Omnixys Online";

  const current = [...PLATFORM_NODES].reverse().find((node) => progress >= node.activeAt);
  return current?.status ?? "Initializing Fabric";
}

export default function OmnixysLoader({ onComplete }: OmnixysLoaderProps) {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [isSingularity, setIsSingularity] = useState(false);
  const completedRef = useRef(false);

  useEffect(() => {
    const duration = reduceMotion ? 900 : 3400;
    const startedAt = performance.now();

    let frame = 0;
    let singularityTimeout = 0;
    let completeTimeout = 0;

    const tick = (time: number) => {
      const value = Math.min(100, ((time - startedAt) / duration) * 100);
      setProgress(value);

      if (value < 100) {
        frame = requestAnimationFrame(tick);
        return;
      }

      if (completedRef.current) return;
      completedRef.current = true;

      setProgress(100);

      singularityTimeout = window.setTimeout(
        () => {
          setIsSingularity(true);
        },
        reduceMotion ? 80 : 520,
      );

      completeTimeout = window.setTimeout(
        () => {
          onComplete();
        },
        reduceMotion ? 220 : 1350,
      );
    };

    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(singularityTimeout);
      window.clearTimeout(completeTimeout);
    };
  }, [onComplete, reduceMotion]);

  const status = useMemo(() => {
    if (isSingularity) return "Entering Ecosystem";
    return getStatus(progress);
  }, [isSingularity, progress]);

  return (
    <Backdrop
      open
      sx={{
        bgcolor: "rgba(3,3,8,.9)",
        backdropFilter: "blur(16px)",
        color: "#fff",
        overflow: "hidden",
        zIndex: (theme) => theme.zIndex.modal + 1000,
      }}
    >
      <Box
        aria-hidden="true"
        sx={{
          background: `
            radial-gradient(circle at 50% 48%, rgba(124,92,252,.18), transparent 34%),
            radial-gradient(circle at 80% 22%, rgba(101,216,255,.1), transparent 32%),
            radial-gradient(circle at 18% 78%, rgba(124,92,252,.08), transparent 34%)
          `,
          inset: 0,
          position: "absolute",
        }}
      />

      <Box
        aria-hidden="true"
        sx={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.5'/%3E%3C/svg%3E\")",
          inset: 0,
          mixBlendMode: "soft-light",
          opacity: 0.05,
          position: "absolute",
        }}
      />

      <motion.div
        animate={{
          opacity: isSingularity ? 0 : 1,
          scale: isSingularity ? 0.18 : 1,
          filter: isSingularity ? "blur(18px)" : "blur(0px)",
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.75,
          ease: SINGULARITY_EASE,
        }}
        style={{
          alignItems: "center",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          maxWidth: "calc(100% - 32px)",
          position: "relative",
          textAlign: "center",
          width: "min(720px, 100%)",
        }}
      >
        <Box
          sx={{
            aspectRatio: "1 / 1",
            maxWidth: { xs: 360, sm: 460, md: 520 },
            position: "relative",
            width: "100%",
          }}
        >
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${VIEWBOX_SIZE} ${VIEWBOX_SIZE}`}
            style={{
              display: "block",
              height: "100%",
              overflow: "visible",
              width: "100%",
            }}
          >
            <defs>
              <filter id="omnixys-loader-glow">
                <feGaussianBlur result="blur" stdDeviation="4" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

              <radialGradient id="omnixys-core-gradient" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(124,92,252,.34)" />
                <stop offset="64%" stopColor="rgba(124,92,252,.1)" />
                <stop offset="100%" stopColor="rgba(124,92,252,0)" />
              </radialGradient>
            </defs>

            <circle cx={CENTER} cy={CENTER} fill="url(#omnixys-core-gradient)" r={CORE_RADIUS + 28} />

            <circle
              cx={CENTER}
              cy={CENTER}
              fill="rgba(8,7,18,.48)"
              r={CORE_RADIUS}
              stroke="rgba(124,92,252,.34)"
              strokeWidth="1.2"
            />

            {PLATFORM_NODES.map((node) => {
              const active = progress >= node.activeAt;
              const start = getLineStart(node);

              return (
                <motion.line
                  key={node.key}
                  animate={{
                    opacity: active ? 1 : 0.16,
                    pathLength: active ? 1 : 0,
                  }}
                  filter={active ? "url(#omnixys-loader-glow)" : undefined}
                  initial={{ opacity: 0, pathLength: 0 }}
                  stroke={
                    node.key === "nexys" || node.key === "journeyxys"
                      ? "#7C5CFC"
                      : "#65D8FF"
                  }
                  strokeLinecap="round"
                  strokeWidth="2"
                  transition={{
                    duration: reduceMotion ? 0 : 0.75,
                    ease: CINEMATIC_EASE,
                  }}
                  x1={start.x}
                  x2={node.x}
                  y1={start.y}
                  y2={node.y}
                />
              );
            })}

            {PLATFORM_NODES.map((node) => {
              const active = progress >= node.activeAt;

              return (
                <g key={node.key}>
                  <motion.circle
                    animate={{
                      opacity: active ? 1 : 0.28,
                      r: active ? 6 : 4,
                    }}
                    cx={node.x}
                    cy={node.y}
                    fill={active ? "#65D8FF" : "rgba(255,255,255,.26)"}
                    filter={active ? "url(#omnixys-loader-glow)" : undefined}
                    transition={{ duration: reduceMotion ? 0 : 0.45 }}
                  />

                  <motion.text
                    animate={{ opacity: active ? 1 : 0.28 }}
                    fill={active ? "#FFFFFF" : "rgba(255,255,255,.44)"}
                    fontSize="12"
                    fontWeight="700"
                    initial={{ opacity: 0 }}
                    letterSpacing="5"
                    textAnchor="middle"
                    transition={{ duration: reduceMotion ? 0 : 0.45 }}
                    x={node.x}
                    y={
                      node.key === "nexys"
                        ? node.y + 30
                        : node.key === "journeyxys"
                          ? node.y - 22
                          : node.y + 28
                    }
                  >
                    {node.label.toUpperCase()}
                  </motion.text>
                </g>
              );
            })}
          </svg>

          <Box
            sx={{
              alignItems: "center",
              display: "flex",
              flexDirection: "column",
              inset: 0,
              justifyContent: "center",
              pointerEvents: "none",
              position: "absolute",
            }}
          >
            <motion.div
              animate={{
                opacity: 1,
                rotate: progress >= 100 ? 360 : 0,
                scale: progress >= 100 ? 1.18 : 1,
                filter:
                  progress >= 100
                    ? "drop-shadow(0 0 34px rgba(124,92,252,.75))"
                    : "drop-shadow(0 0 14px rgba(124,92,252,.35))",
              }}
              initial={{
                opacity: 0,
                rotate: 0,
                scale: reduceMotion ? 1 : 0.96,
              }}
              transition={{
                opacity: { duration: reduceMotion ? 0 : 1 },
                rotate: {
                  duration: progress >= 100 && !reduceMotion ? 0.62 : 0,
                  ease: SINGULARITY_EASE,
                },
                scale: {
                  duration: progress >= 100 && !reduceMotion ? 0.62 : 0,
                  ease: SINGULARITY_EASE,
                },
                filter: {
                  duration: progress >= 100 && !reduceMotion ? 0.62 : 0,
                  ease: SINGULARITY_EASE,
                },
              }}
            >
              <Image
                src="/logo/omnixys-original.png"
                alt="Omnixys"
                width={120}
                height={120}
                priority
              />
            </motion.div>
          </Box>
        </Box>

        <motion.div
          key={status}
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
          transition={{
            duration: reduceMotion ? 0 : 0.45,
            ease: CINEMATIC_EASE,
          }}
        >
          <Typography
            component="p"
            sx={{
              color: "#65D8FF",
              fontSize: ".72rem",
              fontWeight: 800,
              letterSpacing: ".28em",
              lineHeight: 1.6,
              mt: { xs: -1, sm: -2 },
              textTransform: "uppercase",
            }}
          >
            {status}
          </Typography>
        </motion.div>

        <Typography component="p" sx={{ color: "rgba(255,255,255,.36)", fontSize: ".74rem", mt: 1 }}>
          {Math.round(progress)}%
        </Typography>

        <Typography
          component="p"
          sx={{
            color: "rgba(255,255,255,.28)",
            fontSize: ".62rem",
            fontWeight: 700,
            letterSpacing: ".22em",
            mt: 2,
            textTransform: "uppercase",
          }}
        >
          The Fabric of Modular Innovation
        </Typography>
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isSingularity ? 1 : 0,
          scale: isSingularity ? 34 : 0,
        }}
        initial={{ opacity: 0, scale: 0 }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
          ease: SINGULARITY_EASE,
        }}
        style={{
          background:
            "radial-gradient(circle, rgba(0,0,0,1) 0%, rgba(4,4,10,1) 34%, rgba(124,92,252,.34) 58%, rgba(101,216,255,.16) 100%)",
          borderRadius: "999px",
          height: 120,
          left: "50%",
          pointerEvents: "none",
          position: "absolute",
          top: "50%",
          transform: "translate(-50%, -50%)",
          width: 120,
        }}
      />
    </Backdrop>
  );
}