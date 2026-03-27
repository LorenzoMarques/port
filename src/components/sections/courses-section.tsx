import { getTranslations } from "next-intl/server";
import { complementaryCourses } from "@/content/cv";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Props = { locale: "pt" | "en" };

export async function CoursesSection({ locale }: Props) {
  const t = await getTranslations("sections");

  return (
    <section
      id="courses"
      className="scroll-mt-24 border-t border-border bg-background px-4 py-16 sm:px-6"
      aria-labelledby="courses-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="courses-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {t("courses")}
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {complementaryCourses.map((c, i) => (
            <Card key={i} className="border-border shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg">{c.title[locale]}</CardTitle>
                <CardDescription>{c.institution[locale]}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-medium text-teal-700 dark:text-teal-400">
                  {c.period[locale]}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
