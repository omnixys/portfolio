import { CssBaseline } from "@mui/material";
import { NextIntlClientProvider } from "next-intl";
import { ReactNode } from "react";

export interface GlobalLayoutProps {
  children: ReactNode;
  modal: ReactNode;
}

export default function RootLayout({ children }: GlobalLayoutProps) {
  return (
    <html lang="de">
      <body>
        <CssBaseline />
        {children}
      </body>
    </html>
  );
}
