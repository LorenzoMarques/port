import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/hero-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { SkillsSection } from "@/components/sections/skills-section";
import { EducationSection } from "@/components/sections/education-section";
import { CoursesSection } from "@/components/sections/courses-section";
import { ProjectsSection } from "@/components/sections/projects-section";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const l = locale === "en" ? "en" : "pt";

  return (
    <>
      <HeroSection locale={l} />
      <ExperienceSection locale={l} />
      <SkillsSection locale={l} />
      <EducationSection locale={l} />
      <CoursesSection locale={l} />
      <ProjectsSection />
    </>
  );
}
