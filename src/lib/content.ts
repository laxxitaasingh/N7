export type PartnerLogo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  variant?: "compact";
};

export type SolutionCard = {
  title: string;
  description: string;
  href: string;
  icon: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  eyebrow?: string;
  layout?: "lowerCenter";
};

export type NavigationItem = {
  label: string;
  href: string;
  hasDropdown?: boolean;
};

export type InsightArticle = {
  category: string;
  title: string;
  author: string;
  date: string;
  href: string;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type CaseStudy = {
  category: string;
  title: string;
  href: string;
  author?: string;
  date?: string;
  brand?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
};

export type FooterLinkGroup = {
  title: string;
  links: {
    label: string;
    href: string;
  }[];
};

export const navigationItems: NavigationItem[] = [
  {
    label: "Solutions",
    href: "#solutions",
    hasDropdown: true,
  },
  {
    label: "Resources",
    href: "#resources",
    hasDropdown: true,
  },
  {
    label: "About Us",
    href: "#about-us",
  },
] as const;

export const heroContent = {
  title: "The new foundation of modern banking",
  description:
    "We drive innovation and growth, provide seamless customer experience and operational excellence",
  actions: [
    {
      label: "Request Demo",
      href: "#request-demo",
      variant: "primary",
    },
    {
      label: "Contact Us",
      href: "#contact",
      variant: "secondary",
    },
  ],
} as const;

export const partnerLogos: PartnerLogo[] = [
  {
    src: "/assets/logo-shells.png",
    alt: "Shells",
    width: 289,
    height: 74,
  },
  {
    src: "/assets/logo-smartfinder.png",
    alt: "SmartFinder",
    width: 407,
    height: 74,
  },
  {
    src: "/assets/logo-zoomerr.png",
    alt: "Zoomerr",
    width: 308,
    height: 74,
  },
  {
    src: "/assets/logo-artvenue.png",
    alt: "ArtVenue",
    width: 383,
    height: 74,
  },
  {
    src: "/assets/logo-kontrastr.png",
    alt: "Kontrastr",
    width: 302,
    height: 68,
    variant: "compact",
  },
  {
    src: "/assets/logo-wavesmarathon.png",
    alt: "Wavesmarathon",
    width: 431,
    height: 74,
  },
];

export const solutionsContent = {
  title: "All of our solutions are tailor-made to your needs",
  cta: {
    label: "Request Demo",
    href: "#request-demo",
  },
} as const;

const digitalBankingDescription =
  "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients";

export const solutionCards: SolutionCard[] = [
  {
    title: "Core Banking CB7",
    description:
      "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance.",
    href: "#core-banking",
    icon: {
      src: "/assets/solution-core-banking.png",
      alt: "",
      width: 94,
      height: 98,
    },
  },
  {
    title: "Digital Banking N7",
    description: digitalBankingDescription,
    href: "#digital-banking",
    icon: {
      src: "/assets/solution-digital-banking.png",
      alt: "",
      width: 94,
      height: 98,
    },
  },
  {
    title: "Open Banking",
    description:
      "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring.",
    href: "#open-banking",
    icon: {
      src: "/assets/solution-open-banking.png",
      alt: "",
      width: 94,
      height: 98,
    },
  },
  {
    title: "Loan Origination System",
    description: digitalBankingDescription,
    href: "#loan-origination",
    eyebrow: "NBFC",
    icon: {
      src: "/assets/solution-origination.png",
      alt: "",
      width: 94,
      height: 98,
    },
  },
  {
    title: "Loan Management System",
    description: digitalBankingDescription,
    href: "#loan-management",
    eyebrow: "NBFC",
    layout: "lowerCenter",
    icon: {
      src: "/assets/solution-management.png",
      alt: "",
      width: 141,
      height: 147,
    },
  },
];

export const coreBankingFeature = {
  title: "A complete cloud-based core banking.",
  description: "Faster time to market with our cloud-based core banking services",
  actions: {
    demo: {
      label: "Request Demo",
      href: "#request-demo",
    },
    learnMore: {
      label: "Learn More",
      href: "#core-banking",
    },
  },
  dashboard: {
    src: "/assets/cb7-dashboard.png",
    alt: "AML dashboard preview for cloud-based core banking",
    width: 2281,
    height: 1846,
  },
  watermark: {
    src: "/assets/cb7-watermark.png",
    alt: "",
    width: 958,
    height: 410,
  },
} as const;

export const bankingOperationsFeature = {
  title: "Run a more efficient, flexible,and digitally connected corebanking system",
  eyebrow: "What you will get:",
  benefits: [
    "Customer-On Boarding",
    "Managing deposits and withdrawals",
    "Transaction management",
    "Interest Calculation",
    "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)",
    "CRM Activities",
    "Configuring New Banking Products",
    "Loan disbursal and Loan management",
    "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on.",
  ],
  dashboard: {
    src: "/assets/operations-dashboard.png",
    alt: "KYC dashboard preview showing onboarding and branch activity",
    width: 1100,
    height: 923,
  },
} as const;

export const paperlessCta = {
  title: "Take the full advantage of going paper-less now.",
  description:
    "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations",
  actions: {
    contact: {
      label: "Contact Us",
      href: "#contact",
    },
    demo: {
      label: "Request Demo",
      href: "#request-demo",
    },
  },
  watermark: {
    src: "/assets/cb7-watermark.png",
    alt: "",
    width: 958,
    height: 410,
  },
} as const;

export const digitalBankingFeature = {
  marquee: ["N7", "*", "Say", "👋", "to the new way of banking", "*", "CB7", "*"],
  title: "Digital banking out-of-the-box",
  description:
    "N7 helps your financial institution improve the client experience, automate and optimize procedures",
  actions: {
    demo: {
      label: "Request Demo",
      href: "#request-demo",
    },
    learnMore: {
      label: "Learn More",
      href: "#digital-banking",
    },
  },
  featureBlocks: [
    {
      title: "Fully compliant with regulatory requirement",
      description:
        "The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational-risk protocols and procedures.",
      bullets: [
        "Pre-integrated Security System",
        "Fully Compliant With Regulatory Requirement",
        "Digitally Connected Core",
      ],
    },
    {
      title: "No legacy IT systems",
      description:
        "Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.",
      bullets: [
        "Adaptive & Intelligent API monetization",
        "Ambient User Experience",
        "Cloud-native With lower TCO",
      ],
    },
    {
      title: "No traditional branches",
      description:
        "Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimising operational costs for a seamless branchless experience.'",
      bullets: [
        "Branchless & Paperless Banking",
        "Digital Transformation Capability",
        "Optimized, Adoptable and Scalable",
      ],
    },
  ],
  phones: {
    home: {
      src: "/assets/digital-phone-home.png",
      alt: "Digital banking home screen",
      width: 537,
      height: 1086,
    },
    card: {
      src: "/assets/digital-phone-card.png",
      alt: "Digital banking activity analytics screen",
      width: 805,
      height: 1629,
    },
    profile: {
      src: "/assets/digital-phone-profile.png",
      alt: "Digital banking profile screen",
      width: 805,
      height: 1629,
    },
  },
} as const;

export const insightsSection = {
  title: "Get yourself up-to-speed on all the things happening in fintech",
  cta: {
    label: "Insights",
    href: "#resources",
  },
  readAll: {
    label: "Read All Insights",
    href: "#resources",
  },
  articles: [
    {
      category: "Getting Started",
      title: "How to transition from a traditional to a digital bank",
      author: "David Grohl",
      date: "17/08/24",
      href: "#resources",
      image: {
        src: "/assets/insights-card-art.png",
        alt: "Abstract blue fintech symbol pattern",
        width: 590,
        height: 534,
      },
    },
    {
      category: "Getting Started",
      title: "How to transition from a traditional to a digital bank",
      author: "David Grohl",
      date: "17/08/24",
      href: "#resources",
    },
    {
      category: "Getting Started",
      title: "How to transition from a traditional to a digital bank",
      author: "David Grohl",
      date: "17/08/24",
      href: "#resources",
    },
  ],
} as const;

export const caseStudiesSection = {
  title: "Our Case Studies",
  viewAll: {
    label: "View All",
    href: "#case-studies",
  },
  studies: [
    {
      category: "Getting Started",
      title: "How we help brand reach out to more people",
      href: "#case-studies",
      brand: {
        src: "/assets/logo-zoomerr.png",
        alt: "Zoomerr",
        width: 308,
        height: 74,
      },
      image: {
        src: "/assets/insights-card-art.png",
        alt: "Abstract blue fintech symbol pattern",
        width: 590,
        height: 534,
      },
    },
    {
      category: "Getting Started",
      title: "How to transition from a traditional to a digital bank",
      href: "#case-studies",
      author: "David Grohl",
      date: "17/08/24",
      image: {
        src: "/assets/insights-card-art.png",
        alt: "Abstract blue fintech symbol pattern",
        width: 590,
        height: 534,
      },
    },
    {
      category: "Getting Started",
      title: "How to transition from a traditional to a digital bank",
      href: "#case-studies",
      author: "David Grohl",
      date: "17/08/24",
      image: {
        src: "/assets/insights-card-art.png",
        alt: "Abstract blue fintech symbol pattern",
        width: 590,
        height: 534,
      },
    },
    {
      category: "Getting Started",
      title: "How to transition from a traditional to a digital bank",
      href: "#case-studies",
      author: "David Grohl",
      date: "17/08/24",
      image: {
        src: "/assets/insights-card-art.png",
        alt: "Abstract blue fintech symbol pattern",
        width: 590,
        height: 534,
      },
    },
  ],
} as const;

export const footerContent = {
  logo: {
    src: "/assets/footer-n7-logo.png",
    alt: "N7",
    width: 440,
    height: 233,
  },
  locations: [
    {
      city: "London",
      address: "Linktia Infosystems Ltd – CB7, 26 Main Road Sundridge,TN14 6EP, England, United Kingdom.",
    },
    {
      city: "Dubai",
      address:
        "Linktia Infosystems Ltd – CB7,Jumeirah Business, Center 5 Cluster W, Jumeirah Lakes Towers, Dubai, United Arab Emirates",
    },
    {
      city: "London",
      address: "Linktia Infosystems Ltd – CB7,Nirmal, Anand Nagar, Suncity Road, Pune, Maharashtra, 411041, India",
    },
  ],
  groups: [
    {
      title: "Solutions",
      links: [
        { label: "Core Banking CB7", href: "#core-banking" },
        { label: "Digital Banking N7", href: "#digital-banking" },
        { label: "Open Banking", href: "#open-banking" },
        { label: "Loan Origination System", href: "#loan-origination" },
        { label: "Loan Management System", href: "#loan-management" },
        { label: "Digital Transformation", href: "#digital-transformation" },
      ],
    },
    {
      title: "N7 Banking",
      links: [
        { label: "About Us", href: "#about-us" },
        { label: "Solutions", href: "#solutions" },
        { label: "Contact", href: "#contact" },
        { label: "Company", href: "#company" },
        { label: "Careers", href: "#careers" },
        { label: "Insights", href: "#resources" },
        { label: "Core Team", href: "#core-team" },
        { label: "Brand Center", href: "#brand-center" },
      ],
    },
    {
      title: "Our Socials",
      links: [
        { label: "LinkedIn", href: "#linkedin" },
        { label: "X", href: "#x" },
      ],
    },
  ] satisfies FooterLinkGroup[],
  copyright:
    "Copyright © 2022 by Linktia Infosystems Limited — [CB7 and N7 as Commercial Brand] — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]",
} as const;
