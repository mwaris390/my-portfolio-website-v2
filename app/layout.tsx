import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { yearsOfExperience } from "@/lib/experience";

/* Rebuild the page at most once a day so the years of experience stay current. */
export const revalidate = 86400;

/* Self-hosted, swap-optimized fonts (no render-blocking external requests). */
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jbmono",
  display: "swap",
});

const SITE_URL = "https://waris.dev";
const NAME = "Muhammad Waris";
const ROLE = "Full Stack Developer";
const TITLE = `${NAME} | ${ROLE} (Angular and React)`;
const description = () =>
  `Full stack developer with ${yearsOfExperience()}+ years of experience building HR, POS and ERP systems and mobile apps with Angular, React, Next.js and Node.js.`;

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: TITLE,
      template: `%s | ${NAME}`,
    },
    description: description(),
    applicationName: NAME,
    authors: [{ name: NAME, url: SITE_URL }],
    creator: NAME,
    publisher: NAME,
    alternates: { canonical: "/" },
    category: "technology",
    openGraph: {
      type: "website",
      url: SITE_URL,
      siteName: NAME,
      title: TITLE,
      description: description(),
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: TITLE,
      description: description(),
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
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0b0e",
  width: "device-width",
  initialScale: 1,
};

/* Person structured data (rich results / SEO). */
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: NAME,
  jobTitle: ROLE,
  url: SITE_URL,
  email: "mailto:m.waris390@gmail.com",
  image: `${SITE_URL}/me.webp`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gujrat",
    addressCountry: "PK",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Gujrat",
  },
  sameAs: [
    "https://github.com/mwaris390",
    "https://linkedin.com/in/mwaris390/",
    "https://www.upwork.com/freelancers/~0151fd748f57b0dea9",
  ],
  knowsAbout: [
    "Angular",
    "React",
    "Next.js",
    "Node.js",
    "NestJS",
    "Ionic",
    "React Native",
    "TypeScript",
    "PostgreSQL",
    "Prisma",
    "AI Integration",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jbmono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="google-site-verification"
          content="lNQNHzVnvDuyjzVcH1VhgjReHUvS6yw8DgC6bd3f87s"
        />
      </head>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
