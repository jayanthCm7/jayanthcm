import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import { site } from "@/content/site";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Container } from "./primitives";
import { legal, type LegalKey } from "./legal";

export function Footer() {
  const [open, setOpen] = useState<LegalKey | null>(null);
  const doc = open ? legal[open] : null;

  return (
    <footer className="relative overflow-hidden pb-10 pt-16">
      <div className="hairline-x absolute inset-x-0 top-0" aria-hidden />
      <Container>
        <p
          aria-hidden
          className="select-none text-center text-[clamp(3.5rem,15vw,11rem)] font-bold leading-[0.85] tracking-[-0.06em] text-foreground/[0.05]"
        >
          Jayanth <span className="font-accent tracking-[-0.02em]">C M</span>
        </p>

        <div className="mt-10 flex flex-col items-center justify-between gap-6 border-t border-border pt-8 md:flex-row md:items-start">
          <div className="text-center md:text-left">
            <p className="text-sm font-medium text-foreground">
              <span aria-hidden>👋 </span>Designed &amp; Built by Jayanth C M <span aria-label="with love">🧡</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">© 2026 {site.name}. All rights reserved.</p>
            <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-muted-foreground">
              Last updated: {site.lastUpdated}
            </p>
          </div>

          <nav aria-label="Legal">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {(Object.keys(legal) as LegalKey[]).map((k) => (
                <li key={k}>
                  <button
                    type="button"
                    onClick={() => setOpen(k)}
                    className="cursor-pointer underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    {legal[k].title}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </Container>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-h-[85vh] overflow-y-auto rounded-3xl border-border bg-popover p-8 sm:max-w-xl">
          {doc ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-semibold tracking-tight">{doc.title}</DialogTitle>
                <DialogDescription>Last updated: {site.lastUpdated}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 text-[0.95rem] leading-relaxed text-foreground/85">
                {doc.body.map((para) => (
                  <p key={para.slice(0, 32)}>{para}</p>
                ))}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>

      <ScrollTop />
    </footer>
  );
}

function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`icon-btn glass fixed bottom-6 right-6 z-40 size-12 shadow-[var(--shadow-lift)] transition-all duration-500 ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <ArrowUp />
    </button>
  );
}
