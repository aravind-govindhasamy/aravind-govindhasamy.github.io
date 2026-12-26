/* eslint-disable @next/next/no-img-element */
import { Icons } from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { DATA, RESUME_URL } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Markdown from "react-markdown";
import CaseStudiesSection from "@/components/section/case-studies-section";
import CertificationsSection from "@/components/section/certifications-section";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight } from "lucide-react";

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": `${DATA.url}/#person`,
                name: DATA.name,
                url: DATA.url,
                image: `${DATA.url}${DATA.avatarUrl}`,
                jobTitle: DATA.role,
                description: DATA.description,
                email: `mailto:${DATA.contact.email}`,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Coimbatore",
                  addressRegion: "Tamil Nadu",
                  addressCountry: "IN",
                },
                worksFor: {
                  "@type": "Organization",
                  name: "Semicon Media Pvt Ltd",
                  url: "https://www.circuitdigest.cloud/",
                },
                alumniOf: [
                  {
                    "@type": "CollegeOrUniversity",
                    name: "Sri Ramakrishna Mission Vidyalaya College of Arts and Science, Coimbatore",
                    url: "https://www.srmvcas.edu.in/",
                  },
                ],
                sameAs: [
                  DATA.contact.social.GitHub.url,
                  DATA.contact.social.LinkedIn.url,
                  DATA.contact.social.X.url,
                ],
                knowsAbout: [
                  "Full Stack Development",
                  "IoT Platforms",
                  "FastAPI",
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Python",
                  "MQTT",
                  "RFID",
                  "ERPNext",
                  "PostgreSQL",
                  "Computer Vision",
                  "Hardware Integration",
                ],
              },
              {
                "@type": "WebSite",
                "@id": `${DATA.url}/#website`,
                url: DATA.url,
                name: `${DATA.name} | ${DATA.role}`,
                description: DATA.description,
                publisher: {
                  "@id": `${DATA.url}/#person`,
                },
              },
              {
                "@type": "ProfilePage",
                "@id": `${DATA.url}/#profilepage`,
                url: DATA.url,
                name: `${DATA.name} — ${DATA.role}`,
                mainEntity: {
                  "@id": `${DATA.url}/#person`,
                },
              },
            ],
          }),
        }}
      />
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <p className="text-sm font-medium text-primary tracking-wide uppercase">
                {DATA.role}
              </p>
              <h1 className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl">
                Hi, I&apos;m {DATA.name.split(" ")[0]}
              </h1>
              <p className="text-muted-foreground max-w-[600px] md:text-lg">
                {DATA.tagline}
              </p>
              <div>
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <Link href="/#projects" className={cn(buttonVariants({ size: "sm" }))}>
                    View Projects
                  </Link>
                  <Link
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }))}
                  >
                    Download Resume
                  </Link>
                  <Link
                    href={DATA.contact.social.GitHub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="text-muted-foreground hover:text-foreground transition-colors p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <Icons.github className="size-5" aria-hidden />
                  </Link>
                  <Link
                    href={DATA.contact.social.LinkedIn.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="text-muted-foreground hover:text-foreground transition-colors p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
                  >
                    <Icons.linkedin className="size-5" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 shrink-0">
              {/* Plain img, not Radix Avatar: that one only renders the photo after JS loads. */}
              <img
                src={DATA.avatarUrl}
                alt={`Portrait of ${DATA.name}`}
                width={128}
                height={128}
                fetchPriority="high"
                className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted object-cover"
              />
            </div>
          </div>
        </div>
      </section>
      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <div>
            <h2 className="text-xl font-bold">About</h2>
          </div>
          <div>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>
                {DATA.summary}
              </Markdown>
            </div>
          </div>
        </div>
      </section>
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <div>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </div>
          <div>
            <WorkSection />
          </div>
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <div>
            <h2 className="text-xl font-bold">Education</h2>
          </div>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => {
              const hasLink = Boolean(education.href);
              const content = (
                <>
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        width={40}
                        height={40}
                        loading="lazy"
                        decoding="async"
                        className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none bg-background"
                      />
                    ) : (
                      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        {hasLink && (
                          <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" aria-hidden />
                        )}
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                    <span>
                      {education.start} - {education.end}
                    </span>
                  </div>
                </>
              );

              return (
                <div key={`${education.school}-${education.degree}`}>
                  {hasLink ? (
                    <Link
                      href={education.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-x-3 justify-between group"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div className="flex items-center gap-x-3 justify-between">
                      {content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-6">
          <div>
            <h2 className="text-xl font-bold">Skills</h2>
          </div>
          <div className="flex flex-col gap-6">
            {DATA.skills.map((group, groupId) => (
              <div key={group.category}>
                <div className="flex flex-col gap-2.5">
                  <h3 className="text-sm font-semibold text-muted-foreground">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <div
                        key={skill.name}
                        className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-3 flex items-center gap-2"
                      >
                        {skill.icon && (
                          <skill.icon className="size-4 rounded overflow-hidden object-contain" />
                        )}
                        <span className="text-foreground text-sm font-medium">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="case-studies">
        <div>
          <CaseStudiesSection />
        </div>
      </section>
      <section id="projects">
        <div>
          <ProjectsSection />
        </div>
      </section>
      <section id="certifications">
        <CertificationsSection />
      </section>
      <section id="contact">
        <div>
          <ContactSection />
        </div>
      </section>
    </main>
  );
}
