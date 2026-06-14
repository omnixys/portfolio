"use client";

import type React from "react";

import { DeviceProvider } from "@/providers/DeviceProvider";
import ThemeModeProvider from "@/providers/ThemeModeProvider";

type ProviderProps = { children: React.ReactNode };

export default function Provider({ children }: ProviderProps) {
  return (
    <DeviceProvider>
      <ThemeModeProvider>{children}</ThemeModeProvider>
    </DeviceProvider>
  );
}
