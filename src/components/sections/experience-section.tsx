import { getTranslations } from "next-intl/server";
import { experiences } from "@/content/cv";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = { locale: "pt" | "en" };

export async function ExperienceSection({ locale }: Props) {
  const t = await getTranslations("sections");

  return (
    <section
      id="experience"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="experience-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {t("experience")}
        </h2>
        <div className="mt-10 flex flex-col gap-6">
          {experiences.map((exp, i) => (
            <Card
              key={i}
              className="border-border shadow-sm transition hover:border-teal-500/40"
            >
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <CardTitle className="text-xl text-card-foreground">
                    {exp.role[locale]}
                  </CardTitle>
                  <span className="text-sm font-medium text-teal-700 dark:text-teal-400">
                    {exp.period[locale]}
                  </span>
                </div>
                <CardDescription className="text-base text-muted-foreground">
                  {exp.company[locale]} · {exp.location[locale]}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="list-inside list-disc space-y-2 text-muted-foreground">
                  {exp.highlights[locale].map((line, j) => (
                    <li key={j} className="leading-relaxed">
                      {line}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
