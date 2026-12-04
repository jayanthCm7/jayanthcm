import { medicalWritingCopy } from "@/content/site";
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
      </Container>
    </section>
  );
}