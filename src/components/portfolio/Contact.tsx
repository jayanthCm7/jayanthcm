import { useState, type CSSProperties } from "react";
import { Github, Linkedin, Mail } from "lucide-react";

import { contactCopy, site } from "@/content/site";
import { useMagnetic, useRipple } from "@/hooks/use-motion";
import { Container, Reveal, WhatsAppIcon } from "./primitives";

export function Contact() {
  const [revealed, setRevealed] = useState(false);
  const magnetic = useMagnetic<HTMLButtonElement>(0.2);
  const ripple = useRipple();

  return (
    <section id="contact" className="relative py-24 md:py-36">
      <Container>
        <Reveal>
          <div className="contact-panel relative isolate overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-16 shadow-[var(--shadow-lift)] sm:px-12 md:py-24">
            <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
              <div className="bg-grid absolute inset-0" />
              <div className="absolute -left-20 -top-24 size-[28rem] animate-blob rounded-full bg-[var(--blob-1)] blur-[100px]" />
              <div className="absolute -bottom-32 -right-10 size-[26rem] animate-blob rounded-full bg-[var(--blob-2)] blur-[100px] [animation-delay:-8s]" />
            </div>

            <div className="grid gap-14 md:grid-cols-12 md:gap-10">
              <div className="md:col-span-7">
                <div className="eyebrow flex items-center gap-3">
                  <span className="text-brand">07</span>
                  <span className="h-px w-8 bg-border" aria-hidden />
                  <span>Get in touch</span>
                </div>
                <h2 className="mt-5 text-5xl font-bold text-foreground md:text-7xl">
                  {contactCopy.heading}{" "}
                  <span className="inline-block origin-[70%_70%] hover:animate-[wiggle_0.6s_ease-in-out]" role="img" aria-label="waving hand">
                    👋
                  </span>
                </h2>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                  {contactCopy.text} <span aria-hidden>👋</span>
                </p>

                <div className="mt-10 flex min-h-[3.5rem] flex-wrap items-center gap-4">
                  {!revealed ? (
                    <button
                      ref={magnetic}
                      type="button"
                      onPointerDown={ripple}
                      onClick={() => setRevealed(true)}
                      className="btn btn-brand h-14 px-8 text-base"
                    >
                      Say Hello <span aria-hidden>👋</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-4" role="group" aria-label="Contact options">
                      <a
                        href={site.contact.emailHref}
                        aria-label="Send an email"
                        className="icon-btn wiggle spring-in size-16 bg-card shadow-[var(--shadow-lift)]"
                        style={{ "--d": "0ms" } as CSSProperties}
                      >
                        <Mail className="!size-6" />
                      </a>
                      <a
                        href={site.contact.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Message on WhatsApp"
                        className="icon-btn wiggle spring-in size-16 bg-card shadow-[var(--shadow-lift)] hover:!text-success"
                        style={{ "--d": "120ms" } as CSSProperties}
                      >
                        <WhatsAppIcon className="!size-6" />
                      </a>
                      <span className="spring-in font-accent text-xl text-muted-foreground" style={{ "--d": "240ms" } as CSSProperties}>
                        pick one →
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-12 flex flex-wrap items-center gap-3">
                  <span className="eyebrow text-[0.65rem]">Elsewhere</span>
                  <span className="h-px w-6 bg-border" aria-hidden />
                  <a href={site.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="social-link wiggle">
                    <Linkedin className="size-4" /> <span>LinkedIn</span>
                  </a>
                  <a href={site.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="social-link wiggle">
                    <Github className="size-4" /> <span>GitHub</span>
                  </a>
                </div>
              </div>

              <div className="md:col-span-5">
                <div className="glass min-w-0 rounded-3xl border border-border p-6 shadow-[var(--shadow-soft)]">
                  <h3 className="text-xl font-semibold text-foreground">{contactCopy.directHeading}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{contactCopy.directText}</p>
                  <div className="mt-6 space-y-5">
                    <div>
                      <p className="eyebrow text-[0.65rem]">Email</p>
                      <a href={site.contact.emailHref} className="mt-2 block break-all text-base font-medium text-brand underline underline-offset-4">{site.contact.emailHref.slice(7)}</a>
                    </div>
                    <div>
                      <p className="eyebrow text-[0.65rem]">WhatsApp</p>
                      <a href={site.contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-2 block text-base font-medium text-brand underline underline-offset-4">{site.contact.phoneDisplay}</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

