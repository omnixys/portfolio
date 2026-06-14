import { Box } from "@mui/material";
import type { Metadata } from "next";
import type React from "react";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/navbar/landing/Navbar";
import RootProvider from "@/providers/RootProvider";

export const metadata: Metadata = {
  title: "Omnixys",
  description:
    "Omnixys is a modular, event-driven platform for building scalable, secure, and domain-driven software systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#030014",
        overflowY: "auto",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <Navbar />

      <RootProvider>
        {children}

        <Footer isFullSize={true} />
      </RootProvider>
    </Box>
  );
}
