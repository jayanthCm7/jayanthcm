/** Default legal copy shown in footer modals. Edit freely. */
export const legal = {
  privacy: {
    title: "Privacy Policy",
    body: [
      "This website does not collect, store or sell personal data. There are no accounts, no cookies used for tracking and no third-party analytics or advertising scripts.",
      "If you use the contact form, it simply opens your own email app with your message pre-filled. Nothing is sent to or stored on this website. Information you choose to send by email or WhatsApp is used only to reply to you and is never shared.",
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
      "Clinical tools and references shown here (including OPD Compass) are educational resources intended for registered medical practitioners. They do not replace clinical judgement, local protocols or current guidelines. Always verify doses and recommendations independently.",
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
