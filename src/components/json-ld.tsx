import { personal } from "@/content/cv";

type Props = { locale: string };

export function JsonLd({ locale }: Props) {
  const sameAs = [personal.githubUrl, personal.linkedinUrl];
  const description =
    locale === "pt"
      ? "Desenvolvedor full-stack — NestJS, Next.js, React, Python, Django, AWS."
      : "Full-stack developer — NestJS, Next.js, React, Python, Django, AWS.";

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: personal.name,
    email: personal.email,
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
    image: personal.avatarUrl,
    jobTitle: locale === "pt" ? "Desenvolvedor Full-Stack" : "Full-Stack Developer",
    description,
    sameAs,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
