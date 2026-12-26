import { ProjectCard } from "@/components/project-card";
import { buttonVariants } from "@/components/ui/button";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function ProjectsSection() {
    const featured = DATA.projects.filter(
        (project) => "featured" in project && project.featured
    );

    return (
        <div>
            <div className="flex min-h-0 flex-col gap-y-8">
                <div className="flex flex-col gap-y-4 items-center justify-center">
                    <div className="flex items-center w-full">
                        <div
                            className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent"

                        />
                        <div className="border bg-primary z-10 rounded-xl px-4 py-1">
                            <span className="text-background text-sm font-medium">Selected Projects</span>
                        </div>
                        <div
                            className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent"

                        />
                    </div>
                    <div className="flex flex-col gap-y-3 items-center justify-center">
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Work I&apos;d show you first</h2>
                        <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
                            From campus gates to IoT dashboards, with an honest note on
                            what is live, what was a pilot, and what hasn&apos;t launched.
                        </p>
                    </div>
                </div>
                <div className="flex flex-col gap-6 max-w-[800px] mx-auto w-full">
                    {featured.map((project) => (
                        <ProjectCard
                            key={project.title}
                            {...project}
                            role={"role" in project ? project.role : undefined}
                            tags={project.technologies}
                        />
                    ))}
                </div>
                <Link
                    href="/projects"
                    className={cn(buttonVariants({ variant: "outline", size: "sm" }), "self-center")}
                >
                    All {DATA.projects.length} projects
                    <ArrowRight className="size-4" aria-hidden />
                </Link>
            </div>
        </div>
    );
}
