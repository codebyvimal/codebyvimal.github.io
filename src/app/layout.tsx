import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codebyvimal.github.io"),
  title: {
    default: "Vimal Prasath | AI Engineer & Builder",
    template: "%s | Vimal Prasath",
  },
  description: "Portfolio of Vimal Prasath, an aspiring AI Engineer, builder, and 2nd-year CSE (AI & ML) student at VELS University based in Chennai.",
  keywords: ["Vimal Prasath", "AI Engineer", "Builder", "VELS University", "Chennai", "Next.js", "Portfolio", "Machine Learning", "DSA"],
  authors: [{ name: "Vimal Prasath", url: "https://github.com/codebyvimal" }],
  creator: "Vimal Prasath",
  icons: {
    icon: "/logo.jpg",
    apple: "/logo.jpg",
  },
  verification: {
    google: "f84f790a0af46014",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://codebyvimal.github.io",
    title: "Vimal Prasath | AI Engineer & Builder",
    description: "Portfolio of Vimal Prasath, an aspiring AI Engineer and CSE (AI & ML) student based in Chennai.",
    siteName: "Vimal Prasath Portfolio",
    images: [
      {
        url: "/logo.jpg",
        width: 1024,
        height: 1024,
        alt: "Vimal Prasath Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vimal Prasath | AI Engineer & Builder",
    description: "Portfolio of Vimal Prasath, an aspiring AI Engineer and CSE (AI & ML) student based in Chennai.",
    creator: "@codebyvimal",
    images: ["/logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vimal Prasath",
  jobTitle: "Aspiring AI Engineer | Builder by Nature",
  url: "https://github.com/codebyvimal",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Chennai",
    addressRegion: "Tamil Nadu",
    addressCountry: "India"
  },
  email: "vimworks.ai@gmail.com",
  sameAs: [
    "https://github.com/codebyvimal",
    "https://twitter.com/codebyvimal"
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "VELS University"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
