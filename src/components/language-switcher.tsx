"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { routing } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("language");

  const other =
    locale === routing.defaultLocale
      ? routing.locales.find((l) => l !== locale)!
      : routing.defaultLocale;

  const label = other === "en" ? t("switchToEn") : t("switchToPt");

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      className="shrink-0 border-border text-foreground hover:bg-accent"
      aria-label={t("aria")}
      onClick={() => router.replace(pathname, { locale: other })}
    >
      {label}
    </Button>
  );
}
