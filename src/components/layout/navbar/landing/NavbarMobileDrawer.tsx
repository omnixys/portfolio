"use client";

import { Box, Drawer, Stack } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Socials } from "@/constants/socials";
import type { NavItem } from "./navbar.types";

export function NavbarMobileDrawer({
  open,
  onClose,
  items,
}: {
  open: boolean;
  onClose: () => void;
  items: NavItem[];
}) {
  const pathname = usePathname();

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 300,
          backgroundColor: "rgba(7, 7, 9, 0.96)",
          backdropFilter: "blur(20px)",
          color: "#f3f0e8",
          borderLeft: "1px solid rgba(243,240,232,0.1)",
        },
      }}
    >
      <Stack spacing={3} sx={{ p: 3 }}>
        {items.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch
              onClick={onClose}
              style={{
                textDecoration: "none",
                fontSize: "0.72rem",
                fontWeight: 650,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: active ? "#f3f0e8" : "rgba(243,240,232,0.48)",
              }}
            >
              {item.label}
            </Link>
          );
        })}

        <Box sx={{ display: "flex", gap: 2, pt: 2 }}>
          {Socials.map((social) => (
            <Image
              key={social.name}
              src={social.src}
              alt={social.name}
              width={22}
              height={22}
            />
          ))}
        </Box>
      </Stack>
    </Drawer>
  );
}
