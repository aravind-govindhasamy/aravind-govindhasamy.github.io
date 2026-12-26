import { DATA } from "@/data/resume";
import { Badge } from "@/components/ui/badge";
import {
  ExternalLink,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function CredentialsPage() {
  return (
    <section className="container mx-auto px-4 py-8 max-w-4xl min-h-screen pb-24">
      {/* Header */}
      <div className="space-y-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-primary font-mono text-sm tracking-widest uppercase">
            <Sparkles className="size-4 animate-pulse" />
            <span>Learning & Growth</span>
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent">
            Credentials & Certifications
          </h1>
        </div>
        <div>
          <p className="text-muted-foreground text-md max-w-2xl leading-relaxed">
            Courses related to my engineering work, each with a link to verify it.
          </p>
        </div>
      </div>

      {/* Grid of Credentials */}
      <div className="grid grid-cols-1 gap-6">
        {DATA.credentials.map((cred) => (
            <div key={cred.title + cred.credentialId}>
              <div className="group relative flex flex-col md:flex-row gap-6 p-6 rounded-2xl border border-border/80 bg-card hover:bg-accent/10 hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md">
                {/* Glow Accent */}
                <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Left Side: Badge and Info */}
                <div className="flex-1 space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-2xs uppercase font-mono px-2 py-0.5 rounded-full border ${
                        cred.issuer.toLowerCase() === "coursera"
                          ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                          : "bg-green-500/10 text-green-500 border-green-500/20"
                      }`}>
                        {cred.issuer}
                      </span>
                      <span className="text-xs text-muted-foreground font-mono">
                        {cred.date}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors duration-200">
                      {cred.title}
                    </h3>
                  </div>

                  {/* Highlights/Learnings */}
                  {cred.highlights && cred.highlights.length > 0 && (
                    <ul className="space-y-2 text-sm text-muted-foreground font-sans">
                      {cred.highlights.map((highlight: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                          <CheckCircle2 className="size-4 text-primary/70 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Skills tags */}
                  {cred.skills && cred.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {cred.skills.map((skill: string) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="text-2xs bg-muted/60 text-muted-foreground border-none font-medium px-2 py-0.5 rounded-md"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>

                {/* Right Side: Credential Link */}
                <div className="flex flex-col justify-between items-start md:items-end shrink-0 gap-4 md:border-l md:border-border/60 md:pl-6 md:w-48">
                  {cred.credentialId && (
                    <div className="text-left md:text-right space-y-1">
                      <p className="text-3xs uppercase font-mono tracking-wider text-muted-foreground">
                        Credential ID
                      </p>
                      <p className="text-xs font-mono font-medium text-foreground select-all break-all">
                        {cred.credentialId}
                      </p>
                    </div>
                  )}

                  {cred.href ? (
                    <a
                      href={cred.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 border border-border/80 rounded-xl hover:bg-foreground hover:text-background transition-colors duration-200 group/btn shadow-sm"
                    >
                      <span>Show credential</span>
                      <ExternalLink className="size-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-200" />
                    </a>
                  ) : (
                    <div className="h-8" />
                  )}
                </div>
              </div>
            </div>
        ))}
      </div>
    </section>
  );
}
