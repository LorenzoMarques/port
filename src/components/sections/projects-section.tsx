import { getTranslations } from "next-intl/server";
import { getGithubRepos } from "@/lib/github";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import { ExternalLink, GitFork, Star } from "lucide-react";

export async function ProjectsSection() {
  const t = await getTranslations("sections");
  const repos = await getGithubRepos();

  return (
    <section
      id="projects"
      className="scroll-mt-24 px-4 py-16 sm:px-6"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="projects-heading"
          className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
        >
          {t("projects")}
        </h2>
        <p className="mt-2 text-muted-foreground">{t("projectsSubtitle")}</p>

        {repos.length === 0 ? (
          <p className="mt-10 text-muted-foreground">{t("projectsError")}</p>
        ) : (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo) => (
              <Card
                key={repo.id}
                className="flex flex-col border-border shadow-sm transition hover:border-teal-500/40"
              >
                <CardHeader className="pb-2">
                  <CardTitle className="line-clamp-2 text-lg leading-snug">
                    {repo.name}
                  </CardTitle>
                  <CardDescription className="line-clamp-3 min-h-[3.5rem]">
                    {repo.description || "—"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto flex flex-wrap items-center gap-3 pt-0">
                  {repo.language && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
                      {repo.language}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Star className="h-3.5 w-3.5" aria-hidden />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <GitFork className="h-3.5 w-3.5" aria-hidden />
                    {repo.forks_count}
                  </span>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "ml-auto inline-flex",
                    )}
                  >
                    <ExternalLink className="mr-1.5 h-3.5 w-3.5" />
                    {t("viewRepo")}
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
