/** Default legal copy shown in footer modals. Edit freely. */
export const legal = {
  privacy: {
    title: "Privacy Policy",
    body: [
      "This website does not collect, store or sell personal data. There are no accounts, no cookies used for tracking and no third-party analytics or advertising scripts.",
      "The contact section displays email and WhatsApp links. It does not submit or store messages on this website. You choose what information to send through your email service or WhatsApp.",
      "If privacy-friendly analytics (such as Plausible or Umami) are added in future, this policy will be updated to say so.",
    ],
  },
  terms: {
    title: "Terms of Use",
    body: [
      "This site is a personal portfolio. You may browse and share links to it freely.",
      "Content is provided as-is, without warranties of any kind. Links to external sites are provided for convenience; their content and policies are their own.",
      "Please do not copy or republish the design, text or images without permission.",
    ],
  },
  disclaimer: {
    title: "Medical Disclaimer",
    body: [
      "Nothing on this website is medical advice. It does not create a doctor–patient relationship.",
      "Clinical tools and references shown here (including OPD Compass) are educational resources intended for registered medical practitioners, not direct patient use. They are not clinically validated. Independently verify draft prescriptions, calculator results, doses, units, contraindications and recommendations against current local guidelines before any patient-care decision. They do not replace clinical judgement.",
      "If you are unwell or think you may have a medical emergency, contact your doctor or local emergency services immediately.",
    ],
  },
  cookies: {
    title: "Cookies",
    body: [
      "This site does not use tracking or advertising cookies.",
      "Your light/dark theme preference is saved in your browser's local storage so the site remembers it on your next visit. It never leaves your device and you can clear it at any time from your browser settings.",
    ],
  },
  credits: {
    title: "Copyright & Credits",
    body: [
      "© 2026 Dr Jayanth C M. All rights reserved. Text, design and original images on this site belong to the author unless stated otherwise.",
      "Icons by Lucide (ISC licence). Typefaces: Plus Jakarta Sans, Instrument Serif and Geist Mono via Google Fonts (SIL Open Font Licence). OPD Compass uses images from Wikimedia Commons under their respective licences.",
    ],
  },
} as const;

export type LegalKey = keyof typeof legal;
