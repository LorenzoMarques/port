import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import type { Metadata } from "next";
import Link from "next/link";
import {
  personal,
  summary,
  experiences,
  education,
  complementaryCourses,
  skillLists,
} from "@/content/cv";
import { ResumePrintButton } from "@/components/resume-print-button";
import { ResumePrintMode } from "@/components/resume-print-mode";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`../../../../messages/${locale}.json`)).default;
  const m = messages.metadata as { resumeTitle: string };
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";
  const pathPt = "/curriculo";
  const pathEn = "/en/resume";
  return {
    title: m.resumeTitle,
    robots: { index: false, follow: true },
    alternates: {
      canonical: `${base}${locale === "en" ? pathEn : pathPt}`,
      languages: {
        "pt-BR": `${base}${pathPt}`,
        en: `${base}${pathEn}`,
      },
    },
  };
}

export default async function ResumePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale === "en" ? "en" : "pt";
  const t = await getTranslations("resume");
  const ts = await getTranslations("sections");

  return (
    <>
      <ResumePrintMode />
      <div className="print:hidden border-b border-border bg-background px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">{t("printHint")}</p>
            <div className="flex gap-2">
              <ResumePrintButton />
              <Link
                href={locale === "en" ? "/en" : "/"}
                className="inline-flex h-10 items-center rounded-md border border-border px-4 text-sm font-medium text-foreground hover:bg-accent"
              >
                ←
              </Link>
            </div>
          </div>
          <p
            className="print:hidden rounded-md border border-amber-500/35 bg-amber-500/[0.07] px-3 py-2.5 text-sm text-foreground dark:border-amber-400/30 dark:bg-amber-400/[0.08]"
            role="note"
          >
            {t("printBrowserFooterHint")}
          </p>
        </div>
      </div>

      <article className="resume-doc mx-auto max-w-3xl px-6 py-10 text-foreground print:max-w-none print:bg-white print:px-12 print:py-8 print:text-slate-900 print:shadow-none">
        <header className="border-b border-border pb-4 print:border-slate-300">
          <h1 className="font-serif text-3xl font-bold text-foreground print:text-2xl print:text-slate-900">
            {personal.name}
          </h1>
          <p className="mt-1 font-serif text-lg text-muted-foreground print:text-base print:text-slate-800">
            {personal.headline[l]}
          </p>
          <address className="mt-4 not-italic font-serif text-sm leading-relaxed text-muted-foreground print:text-slate-800">
            <p>{personal.city[l]}</p>
            <p>
              <a
                className="text-teal-600 underline decoration-teal-600/40 underline-offset-2 hover:text-teal-500 dark:text-teal-400 dark:decoration-teal-400/40 print:text-slate-900"
                href={`tel:+${personal.phoneWhatsapp}`}
              >
                {personal.phoneDisplay}
              </a>
              {" · "}
              <a
                className="text-teal-600 underline decoration-teal-600/40 underline-offset-2 hover:text-teal-500 dark:text-teal-400 print:text-slate-900"
                href={`mailto:${personal.email}`}
              >
                {personal.email}
              </a>
            </p>
            <p>
              <a
                className="text-teal-600 underline decoration-teal-600/40 underline-offset-2 hover:text-teal-500 dark:text-teal-400 print:text-slate-900"
                href={personal.linkedinUrl}
              >
                {personal.linkedinUrl}
              </a>
            </p>
            <p>
              <a
                className="text-teal-600 underline decoration-teal-600/40 underline-offset-2 hover:text-teal-500 dark:text-teal-400 print:text-slate-900"
                href={personal.githubUrl}
              >
                {personal.githubUrl}
              </a>
            </p>
          </address>
        </header>

        <section className="mt-6">
          <h2 className="border-b border-border font-serif text-sm font-bold uppercase tracking-wide text-foreground print:border-slate-400 print:text-slate-900">
            {t("summary")}
          </h2>
          <p className="mt-2 font-serif text-sm leading-relaxed text-foreground print:text-slate-900">
            {summary[l]}
          </p>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-border font-serif text-sm font-bold uppercase tracking-wide text-foreground print:border-slate-400 print:text-slate-900">
            {t("experience")}
          </h2>
          <div className="mt-3 space-y-5">
            {experiences.map((exp, i) => (
              <div key={i}>
                <div className="flex flex-wrap justify-between gap-2 font-serif text-sm font-semibold text-foreground print:text-slate-900">
                  <span>
                    {exp.role[l]} — {exp.company[l]}
                  </span>
                  <span className="text-muted-foreground print:text-slate-700">
                    {exp.period[l]}
                  </span>
                </div>
                <p className="font-serif text-xs text-muted-foreground print:text-slate-700">
                  {exp.location[l]}
                </p>
                <ul className="mt-2 list-disc pl-5 font-serif text-sm text-foreground print:text-slate-900">
                  {exp.highlights[l].map((line, j) => (
                    <li key={j} className="leading-snug">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-border font-serif text-sm font-bold uppercase tracking-wide text-foreground print:border-slate-400 print:text-slate-900">
            {t("education")}
          </h2>
          <div className="mt-3 space-y-4">
            {education.map((edu, i) => (
              <div key={i}>
                <div className="flex flex-wrap justify-between gap-2 font-serif text-sm font-semibold text-foreground print:text-slate-900">
                  <span>{edu.degree[l]}</span>
                  <span className="text-muted-foreground print:text-slate-700">
                    {edu.period}
                  </span>
                </div>
                <p className="font-serif text-xs text-muted-foreground print:text-slate-700">
                  {edu.institution[l]} — {edu.location[l]}
                </p>
                <p className="mt-1 font-serif text-sm text-foreground print:text-slate-900">
                  {edu.description[l]}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-border font-serif text-sm font-bold uppercase tracking-wide text-foreground print:border-slate-400 print:text-slate-900">
            {t("courses")}
          </h2>
          <ul className="mt-3 list-disc pl-5 font-serif text-sm text-foreground print:text-slate-900">
            {complementaryCourses.map((c, i) => (
              <li key={i}>
                {c.title[l]} — {c.institution[l]} ({c.period[l]})
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6">
          <h2 className="border-b border-border font-serif text-sm font-bold uppercase tracking-wide text-foreground print:border-slate-400 print:text-slate-900">
            {t("skills")}
          </h2>
          <div className="mt-3 space-y-3 font-serif text-sm text-foreground print:text-slate-900">
            {skillLists.map((group) => (
              <p key={group.id}>
                <strong className="font-semibold text-foreground print:text-slate-900">
                  {ts(`skillCategories.${group.id}`)}:{" "}
                </strong>
                {group.items[l]}
              </p>
            ))}
          </div>
        </section>
      </article>

      <style>{`
        @media print {
          @page { margin: 1.2cm; }
          html.resume-print-mode body {
            background: white !important;
            color: #0f172a !important;
          }
          html.resume-print-mode .resume-doc,
          html.resume-print-mode .resume-doc * {
            color: inherit !important;
          }
          html.resume-print-mode .resume-doc a {
            color: #0f172a !important;
            text-decoration: underline;
          }
          .resume-doc { color-adjust: exact; print-color-adjust: exact; }
        }
      `}</style>
    </>
  );
}
