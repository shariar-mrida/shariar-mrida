import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono, Syne } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const SITE_URL = "https://shariar-mrida.github.io/shariar-mrida/";
const OG_IMAGE = "https://shariar-mrida.github.io/shariar-mrida/assets/profileU.jpeg";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#050505",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Md. Shariar Islam Mrida — AI, Machine Learning, Deep Learning, Web & App Developer",
  description:
    "Official portfolio of Md. Shariar Islam Mrida (Shariar Mrida), Computer Science & Engineering undergraduate at North South University. AI, Machine Learning & Deep Learning Engineer, Full-Stack Web & App Developer, Cloud & DevOps Engineer, Embedded & Robotics Builder, Founder of Pre-Seed Grant-backed EpiderAI, NSU Startups Next graduate (InverseMe), ML Instructor at The Scientific Classroom (TSC), and NSU ACM Student Chapter leader.",
  keywords: [
    "Md. Shariar Islam Mrida",
    "Shariar Mrida",
    "Shariar Islam Mrida",
    "shariar-mrida",
    "Md Shariar Islam Mrida",
    "CSE Engineer",
    "AI Developer",
    "Machine Learning",
    "Machine Learning Engineer",
    "Deep Learning",
    "Deep Learning Engineer",
    "Web Developer",
    "App Developer",
    "Full-Stack Web and App Developer",
    "North South University CSE",
    "NSU ACM Student Chapter",
    "EpiderAI",
    "InverseMe",
    "The Scientific Classroom",
    "The Scientific Classroom - TSC",
    "TSC",
    "Step Into Machine Learning",
    "Smart Study Academy",
    "Full-Stack Engineer Bangladesh",
    "Embedded Systems and Robotics",
  ],
  authors: [{ name: "Md. Shariar Islam Mrida", url: SITE_URL }],
  creator: "Md. Shariar Islam Mrida",
  publisher: "Md. Shariar Islam Mrida",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "profile",
    url: SITE_URL,
    siteName: "Md. Shariar Islam Mrida",
    title: "Md. Shariar Islam Mrida — AI, Machine Learning, Deep Learning, Web & App Developer",
    description:
      "Portfolio of Md. Shariar Islam Mrida (Shariar Mrida) — CSE at North South University, AI, Machine Learning, Deep Learning, Web & App Developer, Founder of EpiderAI, InverseMe Coordinator, Instructor at The Scientific Classroom (TSC), and NSU ACM SC Leader.",
    firstName: "Md. Shariar Islam",
    lastName: "Mrida",
    username: "shariar-mrida",
    images: [
      {
        url: OG_IMAGE,
        width: 800,
        height: 800,
        alt: "Md. Shariar Islam Mrida — CSE Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    creator: "@Shariar_Mrida",
    title: "Md. Shariar Islam Mrida — AI, Machine Learning, Deep Learning, Web & App Developer",
    description:
      "Official portfolio of Md. Shariar Islam Mrida (Shariar Mrida) — AI, Machine Learning, Deep Learning, Web & App Developer | CSE at North South University, EpiderAI, InverseMe, The Scientific Classroom (TSC).",
    images: [OG_IMAGE],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}#person`,
      name: "Md. Shariar Islam Mrida",
      alternateName: ["Shariar Mrida", "Shariar Islam Mrida", "shariar-mrida"],
      url: SITE_URL,
      image: OG_IMAGE,
      email: "mailto:shariarmrida03@gmail.com",
      jobTitle: "AI, Machine Learning, Deep Learning, Web & App Developer | CSE Engineer",
      description:
        "Computer Science & Engineering undergraduate at North South University (25% Merit Scholarship), AI, Machine Learning & Deep Learning Engineer, Full-Stack Web & App Developer, Cloud & DevOps Engineer, Embedded & Robotics Builder, Founder of Pre-Seed Grant-backed EpiderAI, Operations Coordinator at InverseMe (NSU Startups Next graduate), Machine Learning Instructor at The Scientific Classroom (TSC), and Sub-Executive & Coordinator at NSU ACM Student Chapter.",
      affiliation: [
        {
          "@type": "CollegeOrUniversity",
          name: "North South University",
        },
        {
          "@type": "Organization",
          name: "NSU ACM Student Chapter",
          url: "https://nsusc.acm.org/members/2421566/",
        },
        {
          "@type": "Organization",
          name: "EpiderAI",
        },
        {
          "@type": "Organization",
          name: "InverseMe",
        },
        {
          "@type": "EducationalOrganization",
          name: "The Scientific Classroom (TSC)",
          alternateName: ["The Scientific Classroom", "TSC"],
        },
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "North South University",
      },
      knowsAbout: [
        "Computer Science and Engineering",
        "Artificial Intelligence",
        "AI Development",
        "Machine Learning",
        "Deep Learning",
        "Web Development",
        "App Development",
        "Full-Stack Web Development",
        "Cloud Computing",
        "DevOps",
        "Embedded Systems",
        "Robotics",
        "Next.js",
        "React",
        "Python",
        "TensorFlow",
        "Docker",
        "AWS",
      ],
      sameAs: [
        "https://github.com/shariar-mrida",
        "https://www.linkedin.com/in/shariar-mrida",
        "https://leetcode.com/u/ShariarMrida",
        "https://www.researchgate.net/profile/Md-Shariar-Mrida",
        "https://nsusc.acm.org/members/2421566/",
        "https://x.com/Shariar_Mrida",
        "https://www.facebook.com/shariar.mrida",
        "https://www.instagram.com/shariar.mrida",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}#website`,
      url: SITE_URL,
      name: "Md. Shariar Islam Mrida",
      alternateName: "Shariar Mrida Portfolio",
      author: { "@id": `${SITE_URL}#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${syne.variable} dark`}
    >
      <body className="font-[family-name:var(--font-space)] bg-[#050505] text-[#fafafa] antialiased selection:bg-white selection:text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
