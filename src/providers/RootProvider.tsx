"use client";

import React from "react";


import { CssBaseline } from "@mui/material";
import { DeviceProvider } from "@/providers/DeviceProvider";
import ThemeModeProvider from "@/providers/ThemeModeProvider";


type ProviderProps = { children: React.ReactNode };

export default function Provider({ children }: ProviderProps) {
  return (
    <DeviceProvider>
      <ThemeModeProvider>
        <CssBaseline />
          {children}
      </ThemeModeProvider>
    </DeviceProvider>
  );
}
