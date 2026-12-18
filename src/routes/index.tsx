import { createFileRoute } from "@tanstack/react-router";

import { site } from "@/content/site";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Experience } from "@/components/portfolio/Experience";
import { Projects } from "@/components/portfolio/Projects";
import { MedicalWriting } from "@/components/portfolio/MedicalWriting";
import { Skills } from "@/components/portfolio/Skills";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";

const title = "Dr Jayanth C M | MBBS · Medical Officer · Health-Tech Builder";
const description =
  "Dr Jayanth C M — Medical Officer in Bengaluru building practical digital tools for clinicians, with a focus on AI in healthcare and medical innovation.";

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Medical Officer",
  description: site.positioning,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Rajiv Gandhi University of Health Sciences" },
  knowsAbout: ["Primary care", "Clinical procedures", "AI in healthcare", "Digital health", "Web design"],
  sameAs: [site.socials.linkedin, site.socials.github],
  ...(site.siteUrl ? { url: site.siteUrl } : {}),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: site.siteUrl ? [{ rel: "canonical", href: `${site.siteUrl}/` }] : [],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain relative min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <MedicalWriting />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
