import { CssBaseline } from "@mui/material";
import { NextIntlClientProvider } from "next-intl";
import { ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
        {children}
      </body>
    </html>
  );
}
