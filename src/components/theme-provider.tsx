"use client";

import { ThemeProvider as AppThemeProvider } from "@/context/theme-context";

type Props = {
  children: React.ReactNode;
};

/** Tema claro/escuro sem next-themes (evita script de hidratação incompatível com React 19). */
export function ThemeProvider({ children }: Props) {
  return <AppThemeProvider>{children}</AppThemeProvider>;
}
