import { Briefcase } from "lucide-react";

import { experience } from "@/content/site";
import { spotlightHandler, useInView, useScrollProgress } from "@/hooks/use-motion";
import { Container, Reveal, SectionHeader } from "./primitives";

export function Experience() {
  const track = useScrollProgress<HTMLOListElement>();

  return (
    <section id="experience" className="relative py-24 md:py-36">
      <div className="hairline-x absolute inset-x-0 top-0" aria-hidden />
      <Container className="grid gap-14 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <SectionHeader
              index="02"
              eyebrow="Experience"
              title={
                <>
                  The path <span className="font-accent">so far.</span>
                </>
              }
              lead="From wards and OPDs to design studios and state-level networks."
            />
          </div>
        </div>

        <ol ref={track} className="relative md:col-span-8 [--progress:0]">
          {/* base line + drawn line */}
          <span className="absolute bottom-2 left-[11px] top-2 w-px bg-border" aria-hidden />
          <span
            className="absolute left-[11px] top-2 w-px origin-top bg-gradient-to-b from-brand to-brand-2 will-change-transform"
            style={{ bottom: "0.5rem", transform: "scaleY(var(--progress))" }}
            aria-hidden
          />
          {experience.map((job, i) => (
            <TimelineItem key={job.role} job={job} index={i} />
          ))}
        </ol>
      </Container>
    </section>
  );
}

function TimelineItem({ job, index }: { job: (typeof experience)[number]; index: number }) {
  const dot = useInView<HTMLSpanElement>(0.6);
  return (
    <li className="relative pb-10 pl-12 last:pb-0">
      <span ref={dot} className="absolute left-0 top-6" aria-hidden>
        <span className="pop relative grid size-[23px] place-items-center rounded-full border border-border bg-background">
          <span className="size-2 rounded-full bg-gradient-to-br from-brand to-brand-2" />
          {job.current ? (
            <span className="absolute inset-0 animate-ping rounded-full border border-brand/50" />
          ) : null}
        </span>
      </span>

      <Reveal delay={index * 60}>
        <article onPointerMove={spotlightHandler} className="surface-card card-lift spotlight overflow-hidden p-6 md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-muted-foreground">{job.period}</span>
            {job.current ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-success/10 px-2.5 py-1 text-xs font-semibold text-success">
                <span className="size-1.5 rounded-full bg-success" /> Current
              </span>
            ) : null}
          </div>
          <h3 className="mt-3 text-2xl font-semibold text-foreground">{job.role}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
            <Briefcase className="size-3.5" aria-hidden /> {job.org}
          </p>
          <ul className="mt-5 space-y-2.5">
            {job.points.map((p) => (
              <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-foreground/85">
                <span className="mt-[0.7em] h-px w-3 shrink-0 bg-brand" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
          {"tags" in job && job.tags ? (
            <div className="mt-5">
              <div className="eyebrow mb-3 text-[0.65rem]">Rotations</div>
              <div className="flex flex-wrap gap-1.5">
                {job.tags.map((t) => (
                  <span key={t} className="rounded-full border border-border bg-secondary px-2.5 py-1 text-xs font-medium text-foreground/80">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </article>
      </Reveal>
    </li>
  );
}
