"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { personal } from "@/content/cv";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";

const navKeys = [
  { href: "#experience" as const, key: "experience" as const },
  { href: "#skills" as const, key: "skills" as const },
  { href: "#education" as const, key: "education" as const },
  { href: "#courses" as const, key: "courses" as const },
  { href: "#projects" as const, key: "projects" as const },
];

/** Chave interna da rota no next-intl (PT `/curriculo`, EN `/resume` na URL). */
function useResumeRoute(): boolean {
  const pathname = usePathname();
  return pathname === "/curriculo";
}

export function SiteHeader() {
  const t = useTranslations("nav");
  const tResume = useTranslations("resume");
  const [open, setOpen] = useState(false);
  const isResume = useResumeRoute();

  return (
    <header
      className={cn(
        "site-header fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md",
        isResume && "print:hidden",
      )}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label="Home"
        >
          <Image
            src={personal.avatarUrl}
            alt={personal.name}
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-full border border-border object-cover"
            priority
          />
          <span className="truncate font-semibold text-foreground">
            {personal.name}
          </span>
        </Link>

        {!isResume && (
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {navKeys.map(({ href, key }) => (
              <a
                key={key}
                href={href}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
              >
                {t(key)}
              </a>
            ))}
          </nav>
        )}

        {isResume && (
          <p className="hidden flex-1 text-center text-sm text-muted-foreground md:block">
            {tResume("pageTitle")}
          </p>
        )}

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon-lg" }),
                "md:hidden",
              )}
              aria-label={t("openMenu")}
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(100%,20rem)]">
              <SheetHeader>
                <SheetTitle className="text-left">{personal.name}</SheetTitle>
              </SheetHeader>
              <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
                {isResume ? (
                  <Link
                    href="/"
                    className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
                    onClick={() => setOpen(false)}
                  >
                    {tResume("backToPortfolio")}
                  </Link>
                ) : (
                  navKeys.map(({ href, key }) => (
                    <a
                      key={key}
                      href={href}
                      className="rounded-md px-3 py-3 text-base font-medium text-foreground hover:bg-accent"
                      onClick={() => setOpen(false)}
                    >
                      {t(key)}
                    </a>
                  ))
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
