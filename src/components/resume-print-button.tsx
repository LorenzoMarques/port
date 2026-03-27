"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

export function ResumePrintButton() {
  const t = useTranslations("resume");

  return (
    <Button
      type="button"
      className="bg-teal-700 hover:bg-teal-800 print:hidden"
      onClick={() => window.print()}
    >
      <Printer className="mr-2 h-4 w-4" />
      {t("savePdf")}
    </Button>
  );
}
