import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { ReactNode } from "react";
import "./globals.css";
import StarsCanvas from "@/components/background/StarBackground";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body>
        {/* <StarsCanvas /> */}
        <SpeedInsights />
        <Analytics />
        <div className="site-content-layer">{children}</div>
      </body>
    </html>
  );
}
