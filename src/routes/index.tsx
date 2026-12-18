import { createFileRoute } from "@tanstack/react-router";

import ogPreview from "@/assets/og-preview.mp4.asset.json";
import { site } from "@/content/site";
import { getRequestOrigin } from "@/lib/origin.functions";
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
const ogVideoUrl = `https://jayanthcm.lovable.app${ogPreview.url}`;

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "Medical Officer",
  description: site.positioning,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Rajiv Gandhi University of Health Sciences" },
  knowsAbout: ["Primary care", "Clinical procedures", "AI in healthcare", "Digital health", "Web design"],
  sameAs: [site.socials.linkedin],
  ...(site.siteUrl ? { url: site.siteUrl } : {}),
};

export const Route = createFileRoute("/")({
  loader: () => getRequestOrigin(),
  head: ({ loaderData }) => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { property: "og:video", content: ogVideoUrl },
      { property: "og:video:secure_url", content: ogVideoUrl },
      { property: "og:video:type", content: "video/mp4" },
      { property: "og:video:width", content: "1200" },
      { property: "og:video:height", content: "630" },
      ...(loaderData
        ? [
            { property: "og:url", content: `${loaderData}/` },
            { property: "og:image", content: `${loaderData}/images/opd-compass-share.png` },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { property: "og:image:alt", content: "OPD Compass clinical reference and draft prescription toolkit" },
            { name: "twitter:image", content: `${loaderData}/images/opd-compass-share.png` },
            { name: "twitter:image:alt", content: "OPD Compass clinical reference and draft prescription toolkit" },
          ]
        : [{ name: "robots", content: "noindex" }]),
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
