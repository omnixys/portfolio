import type { Metadata } from "next";
import type React from "react";
import Navbar from "@/components/layout/navbar/landing/Navbar";
import RootProvider from "@/providers/RootProvider";

export const metadata: Metadata = {
  title: "Omnixys · The Platform Ecosystem",
  description:
    "Omnixys is a family of connected platforms built on a shared digital foundation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "rgba(5, 5, 7, 0.78)",
        overflowX: "hidden",
        position: "relative",
      }}
    >
      <RootProvider>
        <Navbar />
        {children}
      </RootProvider>
    </div>
  );
}
