import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";
import type { Metadata } from "next";

const description =
  "Every project by Aravind Govindhasamy: IoT platforms, RFID systems, ERPNext apps, web tools and early college work.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Projects | ${DATA.name}`,
    description,
    url: `${DATA.url}/projects`,
    siteName: DATA.name,
    type: "website",
    images: [
      {
        url: `${DATA.url}/og.png`,
        width: 1200,
        height: 630,
        alt: `Projects — ${DATA.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${DATA.name}`,
    description,
    images: [`${DATA.url}/og.png`],
  },
};

export default function ProjectsPage() {
  return (
    <section id="projects">
      <h1 className="text-2xl font-semibold tracking-tight mb-2">Projects <span className="ml-1 bg-card border border-border rounded-md px-2 py-1 text-muted-foreground text-sm">{DATA.projects.length}</span></h1>
      <p className="text-sm text-muted-foreground mb-8">
        Everything I&apos;ve built, from current work to college projects.
      </p>
      <div className="flex flex-col gap-6">
        {DATA.projects.map((project) => (
          <ProjectCard
            key={project.title}
            {...project}
            role={"role" in project ? project.role : undefined}
            tags={project.technologies}
          />
        ))}
      </div>
    </section>
  );
}
