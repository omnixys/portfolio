"use client";

import MenuIcon from "@mui/icons-material/Menu";
import { Box, IconButton } from "@mui/material";
import { useState } from "react";
import { NavbarLinks } from "./NavbarLinks";
import { NavbarLogo } from "./NavbarLogo";
import { NavbarMobileDrawer } from "./NavbarMobileDrawer";
import type { NavItem } from "./navbar.types";

const ITEMS: NavItem[] = [
  { label: "Ecosystem", href: "/" },
  { label: "Manifesto", href: "/about/omnixys" },
  { label: "Architecture", href: "/about/omnixys/architecture" },
  { label: "Creator", href: "/about/me" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div
        style={{
          position: "fixed",
          top: 0,
          width: "100%",
          zIndex: 100,
        }}
      >
        <Box
          sx={{
            height: 76,
            px: { xs: 2, md: 4, lg: 6 },
            borderBottom: "1px solid rgba(243,240,232,0.08)",
            backgroundColor: "rgba(5,5,7,0.58)",
            backdropFilter: "blur(18px) saturate(120%)",
          }}
        >
          <Box
            sx={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <NavbarLogo />

            <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
              <NavbarLinks items={ITEMS} />
            </Box>

            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Box
                component="a"
                href="https://github.com/omnixys"
                target="_blank"
                rel="noreferrer"
                sx={{
                  display: { xs: "none", md: "block" },
                  color: "rgba(243,240,232,0.5)",
                  fontSize: 10,
                  fontWeight: 650,
                  letterSpacing: "0.16em",
                  textDecoration: "none",
                  textTransform: "uppercase",
                  transition: "color 300ms ease",
                  "&:hover": { color: "#f3f0e8" },
                }}
              >
                Open source ↗
              </Box>
              <IconButton
                onClick={() => setOpen(true)}
                aria-label="Open navigation"
                sx={{
                  display: { md: "none" },
                  color: "rgba(243,240,232,0.72)",
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </div>

      <NavbarMobileDrawer
        open={open}
        onClose={() => setOpen(false)}
        items={ITEMS}
      />
    </>
  );
}
