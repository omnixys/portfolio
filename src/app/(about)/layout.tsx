import type { Metadata } from "next";
import Navbar from "@/components/layout/navbar/landing/Navbar";
import RootProvider from "@/providers/RootProvider";

export const metadata: Metadata = {
  title: "About · Omnixys",
  description:
    "Omnixys is a modular software platform designed around domain-driven design, event-driven architecture, and scalable microservices.",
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
