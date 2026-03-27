"use client";

import { useEffect } from "react";

/**
 * Ativa modo de impressão do currículo: esconde header/footer do site no PDF.
 */
export function ResumePrintMode() {
  useEffect(() => {
    document.documentElement.classList.add("resume-print-mode");
    return () => document.documentElement.classList.remove("resume-print-mode");
  }, []);
  return null;
}
