import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { medicalWritingCopy, medicalWritingProjects } from "@/content/site";
import { Container, SectionHeader } from "./primitives";

export function MedicalWriting() {
  return (
    <section id="writing" className="relative py-24 md:py-36">
      <div className="hairline-x absolute inset-x-0 top-0" aria-hidden />
      <Container>
        <SectionHeader
          index="04"
          eyebrow="Medical writing"
          title={
            <>
              Medical <span className="font-accent text-gradient">writing.</span>
            </>
          }
          lead={medicalWritingCopy.lead}
        />
        <div className="mt-14 border-t border-border pt-6">
          <p className="eyebrow">{medicalWritingCopy.category}</p>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {medicalWritingProjects.map((poster) => (
              <Dialog key={poster.title}>
                <article className="surface-card overflow-hidden p-3">
                  <div className="aspect-[4/5] overflow-hidden rounded-lg border border-border bg-secondary">
                    <img
                      src={poster.image}
                      alt={poster.alt}
                      width={1080}
                      height={1350}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-contain"
                    />
                  </div>
                  <div className="px-2 pb-2 pt-4">
                    <h3 className="text-lg font-semibold text-foreground">{poster.title}</h3>
                    <DialogTrigger asChild>
                      <Button
                        type="button"
                        variant="ghost"
                        className="mt-2 h-auto px-0 py-2 text-sm font-semibold text-brand hover:bg-transparent hover:text-brand-2"
                      >
                        View poster <ArrowUpRight aria-hidden />
                      </Button>
                    </DialogTrigger>
                  </div>
                </article>
                <DialogContent className="max-h-[92vh] w-[calc(100%-1rem)] gap-5 overflow-y-auto rounded-xl border-border bg-popover p-4 sm:w-full sm:max-w-5xl sm:p-6">
                  <DialogHeader>
                    <DialogTitle className="pr-8 text-2xl">{poster.title}</DialogTitle>
                    <DialogDescription>Full-size poster preview.</DialogDescription>
                  </DialogHeader>
                  <img
                    src={poster.image}
                    alt={poster.alt}
                    width={1080}
                    height={1350}
                    decoding="async"
                    className="mx-auto max-h-[70vh] w-auto max-w-full object-contain"
                  />
                  <a
                    href={poster.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost mx-auto"
                  >
                    Open full size <ArrowUpRight aria-hidden />
                  </a>
                </DialogContent>
              </Dialog>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}