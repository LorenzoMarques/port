import { getTranslations } from "next-intl/server";
import * as Si from "react-icons/si";
import * as Di from "react-icons/di";
import { skillEntries, skillLists } from "@/content/cv";
import type { SkillEntry } from "@/content/cv";

type Props = { locale: "pt" | "en" };

function SkillIcon({ entry, locale }: { entry: SkillEntry; locale: "pt" | "en" }) {
  const Icon =
    entry.icon.startsWith("Di") ?
      (Di as Record<string, React.ComponentType<{ className?: string }>>)[entry.icon]
    : (Si as Record<string, React.ComponentType<{ className?: string }>>)[entry.icon];
  const label = entry.label?.[locale] ?? entry.icon.replace(/^Si/, "");

  if (!Icon) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-border bg-card p-4 shadow-sm transition hover:border-teal-500/40">
      <Icon className="h-10 w-10 text-foreground grayscale" aria-hidden />
      <span className="text-center text-xs font-medium text-muted-foreground">
        {label}
      </span>
    </div>
  );
}

export async function SkillsSection({ locale }: Props) {
  const t = await getTranslations("sections");

  return (
    <section
      id="skills"
      className="scroll-mt-24 bg-muted/50 px-4 py-16 sm:px-6"
      aria-labelledby="skills-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="skills-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {t("skillsTitle")}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {skillEntries.map((entry, i) => (
            <SkillIcon key={i} entry={entry} locale={locale} />
          ))}
        </div>

        <div className="mt-12 space-y-8">
          {skillLists.map((group) => (
            <div key={group.id}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-teal-700 dark:text-teal-400">
                {t(`skillCategories.${group.id}`)}
              </h3>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                {group.items[locale]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
