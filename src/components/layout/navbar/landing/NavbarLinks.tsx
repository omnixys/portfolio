"use client";

import { Box } from "@mui/material";
import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "./navbar.types";

export function NavbarLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <Box
      sx={{
        display: { xs: "none", md: "flex" },
        gap: { md: 2.8, lg: 4.2 },
        position: "relative",
      }}
    >
      {items.map((item) => {
        const active =
          pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Box key={item.href} sx={{ position: "relative" }}>
            {active && (
              <motion.div
                layoutId="nav-active-indicator"
                transition={{
                  duration: 0.45,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: -9,
                  left: 0,
                  height: 1,
                  background: "rgba(243,240,232,0.72)",
                }}
              />
            )}

            <Link
              href={item.href}
              prefetch
              style={{
                position: "relative",
                zIndex: 1,
                textDecoration: "none",
                color: active ? "#f3f0e8" : "rgba(243,240,232,0.45)",
                fontWeight: 650,
                fontSize: "0.61rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
              }}
            >
              {item.label}
            </Link>
          </Box>
        );
      })}
    </Box>
  );
}
