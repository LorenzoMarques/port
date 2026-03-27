import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { personal, summary } from "@/content/cv";
import { buttonVariants } from "@/components/ui/button-variants";
import { cn } from "@/lib/utils";
import { MessageCircle, FileText } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { LuLinkedin } from "react-icons/lu";

type Props = { locale: "pt" | "en" };

export async function HeroSection({ locale }: Props) {
  const t = await getTranslations("hero");
  const headline = personal.headline[locale];
  const text = summary[locale];

  return (
    <section className="border-b border-border bg-gradient-to-b from-background to-muted/40 px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-teal-700 dark:text-teal-400">
          {headline}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          {personal.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {text}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${personal.phoneWhatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-teal-700 text-white hover:bg-teal-800",
            )}
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            {t("ctaWhatsapp")}
          </a>
          <a
            href={personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            <SiGithub className="mr-2 h-4 w-4" />
            {t("ctaGithub")}
          </a>
          <a
            href={personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            <LuLinkedin className="mr-2 h-4 w-4" />
            {t("ctaLinkedin")}
          </a>
          <Link
            href="/curriculo"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "inline-flex",
            )}
          >
            <FileText className="mr-2 h-4 w-4" />
            {t("ctaResume")}
          </Link>
        </div>
      </div>
    </section>
  );
}
