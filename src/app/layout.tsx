import { CssBaseline } from "@mui/material";
import { NextIntlClientProvider } from "next-intl";
import { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";

export interface GlobalLayoutProps {
  children: ReactNode;
  modal: ReactNode;
}

export default function RootLayout({ children }: GlobalLayoutProps) {
  return (
    <html lang="de">
      <body>
        <CssBaseline />
        <SpeedInsights />
        <Analytics />
        {children}
      </body>
    </html>
  );
}
