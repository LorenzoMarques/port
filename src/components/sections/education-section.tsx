import { getTranslations } from "next-intl/server";
import { education } from "@/content/cv";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = { locale: "pt" | "en" };

export async function EducationSection({ locale }: Props) {
  const t = await getTranslations("sections");

  return (
    <section
      id="education"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="education-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="education-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {t("education")}
        </h2>
        <div className="mt-10 flex flex-col gap-6">
          {education.map((edu, i) => (
            <Card key={i} className="border-border shadow-sm">
              <CardHeader>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <CardTitle className="text-xl">{edu.degree[locale]}</CardTitle>
                  <span className="text-sm font-medium text-teal-700 dark:text-teal-400">
                    {edu.period}
                  </span>
                </div>
                <CardDescription className="text-base text-muted-foreground">
                  {edu.institution[locale]} · {edu.location[locale]}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {edu.description[locale]}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
