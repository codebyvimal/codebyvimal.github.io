import type { Metadata } from "next";
import { email, github, projects } from "@/lib/data";
import "./globals.css";

const siteUrl = "https://codebyvimal.github.io";
const title = "Vimal Prasath · Software portfolio";
const description =
  "Vimal Prasath is a builder and CSE (AI & ML) student in India building with AI, Linux, TypeScript, Kotlin, and Python. Explore selected projects, experience, and milestones.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Vimal Prasath",
  },
  description,
  keywords: [
    "Vimal Prasath",
    "codebyvimal",
    "AI Engineer",
    "Software Builder",
    "Omarchy Focus Gate",
    "Stash App",
    "Day Journal",
    "Deep Work Tracker",
    "Python",
    "TypeScript",
    "Kotlin",
    "Linux",
    "India",
  ],
  authors: [{ name: "Vimal Prasath", url: github }],
  creator: "Vimal Prasath",
  alternates: { canonical: "/" },
  icons: { icon: "/logo.jpg", apple: "/logo.jpg" },
  verification: { google: "f84f790a0af46014" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Vimal Prasath Portfolio",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/musashi.png", alt: "Vimal Prasath portfolio preview" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@codebyvimal",
    images: ["/musashi.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Vimal Prasath",
      alternateName: "codebyvimal",
      jobTitle: "Builder & Aspiring AI Engineer",
      description,
      url: siteUrl,
      email: `mailto:${email}`,
      address: {
        "@type": "PostalAddress",
        addressCountry: "India",
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "VELS University",
      },
      sameAs: [
        github,
        "https://x.com/codebyvimal",
        "https://www.linkedin.com/in/codebyvimal",
        "https://leetcode.com/u/code_by_vimal/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Vimal Prasath · Software portfolio",
      description,
      author: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Selected Projects",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: project.title,
          description: project.summary,
          codeRepository: project.url,
          programmingLanguage: [...project.tech],
          author: { "@id": `${siteUrl}/#person` },
        },
      })),
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
