"use client";

import { Box } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const MotionBox = motion.create(Box);

interface TransitionProviderProps {
  children: ReactNode;
}

export default function TransitionProvider({
  children,
}: TransitionProviderProps) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  // const isAboutPage = pathname.startsWith("/about/me");
    const isAboutPage = pathname === '/about/me' || pathname ==='/about/me/about';

  return (
    <AnimatePresence mode="wait">
      <Box
        key={pathname}
        sx={{
          width: "100vw",
          minHeight: "100vh",
          position: "relative",
          zIndex: 1,
          background: isAboutPage?
            "linear-gradient(to bottom, rgb(219 234 254), rgb(254 202 202))" : null,
        }}
      >
        {/* TOP CURTAIN */}
        <MotionBox
          sx={{
            position: "fixed",
            inset: 0,
            width: "100vw",
            height: "100vh",
            bgcolor: "black",
            borderBottomLeftRadius: 100,
            borderBottomRightRadius: 100,
            zIndex: 40,
            pointerEvents: "none",
          }}
          animate={{ height: "0vh" }}
          exit={{ height: reducedMotion ? "0vh" : "140vh" }}
          transition={{ duration: reducedMotion ? 0 : 0.5, ease: "easeOut" }}
        />

        {/* PAGE LABEL */}
        <MotionBox
          sx={{
            position: "fixed",
            inset: 0,
            m: "auto",
            width: "fit-content",
            height: "fit-content",
            color: "white",
            fontSize: "6rem", // text-8xl
            cursor: "default",
            zIndex: 50,
            pointerEvents: "none",
          }}
          initial={{ opacity: reducedMotion ? 0 : 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {pathname.substring(1)}
        </MotionBox>

        {/* BOTTOM CURTAIN */}
        <MotionBox
          sx={{
            position: "fixed",
            bottom: 0,
            width: "100vw",
            height: "100vh",
            bgcolor: "black",
            borderTopLeftRadius: 100,
            borderTopRightRadius: 100,
            zIndex: 30,
            pointerEvents: "none",
          }}
          initial={{ height: reducedMotion ? "0vh" : "140vh" }}
          animate={{
            height: "0vh",
            transition: { delay: reducedMotion ? 0 : 0.5 },
          }}
        />

        {/* PAGE CONTENT */}
                <Box sx={{ height: "calc(100vh - 6rem)" }}>{children}</Box>
      </Box>
    </AnimatePresence>
  );
}
