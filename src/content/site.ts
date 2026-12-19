/**
 * Site content — edit text, links and projects here without touching components.
 * Anything written in [square brackets] is a placeholder for you to replace.
 */

export const site = {
  name: "Dr Jayanth C M",
  firstName: "Jayanth",
  lastName: "C M",
  initials: "JC",
  title: "MBBS | Medical Officer | Health-Tech Builder | Tech Enthusiast",
  location: "Bengaluru, Karnataka, India",
  tagline: ["Care.", "Curiosity.", "Innovation."],
  positioning:
    "A doctor who builds practical digital tools for clinicians, with a focus on AI in healthcare and medical innovation.",
  roles: ["Medical Officer", "Clinical Tool Builder", "AI in Healthcare Enthusiast", "Tech Enthusiast", "Designer"],

  /** Profile photo. Set to "/images/jayanth-profile.jpg" after adding the file to public/images. Empty = monogram. */
  photo: "",

  /** Public site URL (no trailing slash), used for canonical + sitemap. e.g. "https://jayanthcm.com" */
  siteUrl: "",

  /** CV download. Put the PDF in public/ and set available: true. */
  cv: { url: "/Dr-Jayanth-CM-CV.pdf", available: false },

  lastUpdated: "December 2026",

  contact: {
    emailHref: "mailto:jayantsm.arpita@gmail.com",
    whatsappHref: "https://wa.me/917483122714?text=Hello%20Dr%20Jayanth",
    phoneDisplay: "+91 74831 22714",
  },

  socials: {
    linkedin: "https://www.linkedin.com/in/jayanthcm777",
    github: "https://github.com/jayanthCm7",
  },
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "writing", label: "Writing" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const about = {
  text: "I am Dr Jayanth C M, an MBBS graduate with a strong interest in patient-centred care, clinical procedures, artificial intelligence in healthcare, and medical innovation. A curious learner and collaborative professional, I enjoy bringing together clinical knowledge, clear communication, and technology to create practical healthcare solutions.",
  highlights: [
    {
      icon: "stethoscope",
      title: "Clinical Care",
      body: "Patient-centred primary care, clinical procedures and timely referral.",
    },
    {
      icon: "brain",
      title: "Healthcare + AI",
      body: "Exploring how AI and digital tools can support everyday clinical work.",
    },
    {
      icon: "palette",
      title: "Digital Creativity",
      body: "Logos, posters, websites, apps and media — clear, purposeful design.",
    },
    {
      icon: "users",
      title: "Leadership",
      body: "Coordinating teams and volunteers on state-level initiatives.",
    },
  ],
  interests: [
    "Clinical Procedures",
    "Internal Medicine",
    "AI in Healthcare",
    "Medical Research",
    "Digital Health",
  ],
} as const;

export const experience = [
  {
    role: "Medical Officer",
    org: "Primary Health Centre (PHC)",
    period: "June 2026 – Present",
    current: true,
    points: [
      "Primary and preventive care; diagnosis and management of common illnesses",
      "OPD, chronic disease and basic emergency management with timely referral",
      "Health education, screening and community health activities",
      "Clinical records and coordination with the healthcare team",
    ],
  },
  {
    role: "Medical Intern",
    org: "Government Hospital",
    period: "2025 – 2026",
    points: [
      "Patient evaluation, ward management, emergency care, minor procedures, documentation",
    ],
    tags: [
      "Medicine",
      "Surgery",
      "Paediatrics",
      "Obstetrics & Gynaecology",
      "Orthopaedics",
      "Ophthalmology",
      "ENT",
      "Community Medicine",
      "Emergency Medicine",
    ],
  },
  {
    role: "State Design & Technology Coordinator",
    org: "NGO",
    period: "2021 – 2024",
    points: [
      "Led state-level design and technology initiatives; digital content and campaign materials",
      "Coordinated teams and volunteers on digital outreach projects",
    ],
  },
  {
    role: "Freelancing",
    org: "Independent",
    period: "2021 – Present",
    current: true,
    points: ["Logo and poster design", "Website designing", "Medical writing"],
  },
];

export const featuredProject = {
  name: "OPD Compass",
  subtitle: "Clinical Reference & Draft Prescription Toolkit",
  year: "2026",
  live: "https://opdcompass.medtech.workers.dev",
  code: "https://github.com/jayanthCm7/opdcompass",
  image: "/images/opd-compass.png",
  description:
    "Browser-based OPD reference covering 64 cases (46 Medicine, 18 Obstetrics & Gynaecology) with diagnosis, investigations, treatment guidance, cautions and red-flag referral criteria.",
  stats: [
    { value: "64", label: "OPD cases" },
    { value: "8", label: "Clinical calculators" },
    { value: "0", label: "Accounts or server data" },
  ],
  features: [
    "Draft prescription builder — print, copy, WhatsApp share",
    "Emergency red-flag alerts",
    "Dark mode & privacy-first design",
  ],
  calculators: [
    "BMI",
    "Paediatric paracetamol",
    "Creatinine clearance",
    "CURB-65",
    "Centor/McIsaac",
    "Gestational age",
    "BP & MAP",
    "ORS",
  ],
  tech: ["HTML", "Tailwind CSS", "JavaScript", "Wikimedia Commons API", "Cloudflare Workers"],
  warningTitle: "Clinical safety warning",
  note: "Educational reference only; not clinically validated. For registered medical practitioners, not direct patient use. Do not use draft prescriptions or calculator results for patient care without independent verification of the diagnosis, dose, units, contraindications and current local guidelines. This includes the paediatric paracetamol calculator. Not a substitute for clinical judgement.",
};

export const otherProjects = [
  { title: "Logo design work", kind: "Brand identity", icon: "pen" },
  { title: "Poster campaigns", kind: "Campaign design", icon: "palette" },
  {
    title: "This portfolio",
    kind: "Website",
    image: "/images/portfolio-preview.png",
    alt: "Screenshot of Dr Jayanth C M’s portfolio website",
    status: "Live",
  },
];

export const medicalWritingCopy = {
  lead: "Clear, evidence-informed writing on medicine and healthcare.",
  category: "Personal projects · Medical Writing & Health Communication",
};

export const medicalWritingProjects = [
  {
    title: "Antibiotics: Responsible Use",
    image: "/images/responsible-antibiotic-use-poster.png",
    alt: "Educational poster about responsible antibiotic use",
  },
  {
    title: "Paracetamol Overdose: Medication Safety",
    image: "/images/paracetamol-overdose-poster.png",
    alt: "Educational poster about paracetamol overdose and medication safety",
  },
  {
    title: "Hypertension Awareness",
    image: "/images/hypertension-awareness-poster.png",
    alt: "Educational poster about hypertension awareness",
  },
  {
    title: "Dengue Warning Signs",
    image: "/images/dengue-warning-signs-poster.png",
    alt: "Educational poster about dengue warning signs",
  },
];

export const handbookProject = {
  title: "OPD Compass — Educational PDF Handbook",
  description:
    "A downloadable collection of Medicine and Obstetrics & Gynaecology case notes for medical learners and practitioners.",
  link: "https://topmate.io/drjayanth_c_m/2443504",
  button: "Get the PDF",
  note: "Educational reference only; not clinically validated. Not for direct patient use. Verify all recommendations and doses independently against current local guidelines before any patient-care decision.",
};

export const skills = [
  {
    group: "Clinical",
    icon: "heart-pulse",
    items: [
      "Clinical examination & assessment",
      "Basic emergency management",
      "Minor procedures",
      "Medical documentation",
    ],
  },
  {
    group: "Technical",
    icon: "cpu",
    items: [
      "HTML",
      "CSS / Tailwind",
      "JavaScript",
      "Web design",
      "Graphic design",
      "Microsoft Office",
      "AI tools for healthcare",
    ],
  },
  {
    group: "Professional",
    icon: "sparkles",
    items: ["Teamwork & communication", "Leadership", "Critical thinking", "Creativity"],
  },
];

export const education = [
  {
    degree: "MBBS",
    school: "Rajiv Gandhi University of Health Sciences (RGUHS)",
    period: "2020 – 2026",
  },
  {
    degree: "12th",
    school: "Department of Pre-University Education, Karnataka",
    period: "[2019]",
    score: "94%",
  },
];

export const leadership = { role: "Class Representative" };

export const languages = ["English", "Kannada", "Hindi"];

export const contactCopy = {
  directHeading: "Reach me directly",
  directText: "Copy my email address into any email service, or contact me on WhatsApp. You do not need a configured email app to use WhatsApp.",
  heading: "Say Hello",
  text: "Great ideas start with a conversation. Whether you have a project in mind, an opportunity to collaborate, or simply want to say hello, I'd love to hear from you. Drop me a message, and I'll get back to you as soon as I can.",
};
