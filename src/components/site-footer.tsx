"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function SiteFooter() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();
  const pathname = usePathname();
  const isResume = pathname === "/curriculo";

  return (
    <footer
      className={cn(
        "site-footer border-t border-border bg-background py-8 text-center text-sm text-muted-foreground",
        isResume && "print:hidden",
      )}
    >
      <p>
        © {year} Lorenzo Marques. {t("rights")}
      </p>
    </footer>
  );
}
