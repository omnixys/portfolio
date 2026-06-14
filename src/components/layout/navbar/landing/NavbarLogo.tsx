"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";

export function NavbarLogo() {
  return (
    <Box
      component="a"
      href="/"
      sx={{
        display: "flex",
        alignItems: "center",
        textDecoration: "none",
      }}
    >
      <Box
        sx={{
          cursor: "pointer",
          opacity: 0.86,
          transition: "opacity 300ms ease",
          "&:hover": { opacity: 1 },
        }}
      >
        <Image
          src="/logo/omnixys-white.png"
          alt="Omnixys"
          width={30}
          height={30}
        />
      </Box>

      <Typography
        sx={{
          ml: 1.25,
          color: "#f3f0e8",
          fontSize: 13,
          fontWeight: 620,
          letterSpacing: "-0.02em",
        }}
      >
        Omnixys
      </Typography>
    </Box>
  );
}
