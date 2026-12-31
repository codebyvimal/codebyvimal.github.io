import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import {
  CANONICAL_URL,
  PAGE_COPY,
  PAGE_PATH,
  PAGE_SEO,
  PUBLISH_DATE,
  SITE_URL,
} from "@/lib/free-ai-courses";
import {
  CANONICAL_URL as OBSIDIAN_CANONICAL_URL,
  PAGE_COPY as OBSIDIAN_PAGE_COPY,
  PAGE_PATH as OBSIDIAN_PAGE_PATH,
  PUBLISH_DATE as OBSIDIAN_PUBLISH_DATE,
  PUBLISH_DATE_DISPLAY as OBSIDIAN_PUBLISH_DATE_DISPLAY,
} from "@/lib/my-ai-read-old-notes";
import "./blog-index.css";

const blogIndexUrl = `${SITE_URL}/blog/`;
const blogIndexTitle = "Blog | Vimal Prasath";
const blogIndexDescription =
  "Notes and guides by Vimal Prasath on learning and building with AI.";

export const metadata: Metadata = {
  title: {
    absolute: blogIndexTitle,
  },
  description: blogIndexDescription,
  alternates: {
    canonical: blogIndexUrl,
  },
  openGraph: {
    type: "website",
    url: blogIndexUrl,
    title: blogIndexTitle,
    description: blogIndexDescription,
    siteName: "Vimal Prasath",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: blogIndexTitle,
    description: blogIndexDescription,
    creator: "@codebyvimal",
  },
};

const posts = [
  {
    href: OBSIDIAN_PAGE_PATH,
    title: OBSIDIAN_PAGE_COPY.title,
    summary: OBSIDIAN_PAGE_COPY.summary,
    dateDisplay: OBSIDIAN_PUBLISH_DATE_DISPLAY,
    dateTime: OBSIDIAN_PUBLISH_DATE,
  },
  {
    href: PAGE_PATH,
    title: PAGE_COPY.title,
    summary: PAGE_SEO.description,
    dateDisplay: "28 December 2026",
    dateTime: PUBLISH_DATE,
  },
];

const blogJsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Vimal Prasath Blog",
  description: blogIndexDescription,
  url: blogIndexUrl,
  author: {
    "@type": "Person",
    name: "Vimal Prasath",
    url: `${SITE_URL}/`,
  },
  blogPost: [
    {
      "@type": "BlogPosting",
      headline: OBSIDIAN_PAGE_COPY.title,
      url: OBSIDIAN_CANONICAL_URL,
      datePublished: OBSIDIAN_PUBLISH_DATE,
    },
    {
      "@type": "BlogPosting",
      headline: PAGE_COPY.title,
      url: CANONICAL_URL,
      datePublished: PUBLISH_DATE,
    },
  ],
};

export default function BlogIndexPage() {
  return (
    <div id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader active="blog" />
      <main id="main">
        <div className="container blog-index">
          <header className="blog-index-header">
            <h1 className="blog-index-title">Blog</h1>
            <p className="blog-index-subtitle">
              Notes and guides on learning and building with AI.
            </p>
          </header>

          <ul className="blog-post-list">
            {posts.map((post) => (
              <li key={post.href}>
                <Link href={post.href} className="blog-post-card">
                  <time className="blog-post-date" dateTime={post.dateTime}>
                    {post.dateDisplay}
                  </time>
                  <h2 className="blog-post-title">{post.title}</h2>
                  <p className="blog-post-summary">{post.summary}</p>
                  <span className="blog-post-read">Read post →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
