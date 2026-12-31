import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SectionTitle from "@/components/manixh/SectionTitle";
import {
  AGENT_PROMPT,
  buildBlogPostingJsonLd,
  CANONICAL_URL,
  FOLDER_STRUCTURE,
  GRAPH_IMAGE,
  GRAPH_IMAGE_ALT,
  GRAPH_IMAGE_HEIGHT,
  GRAPH_IMAGE_WIDTH,
  GRAPH_LEGEND,
  PAGE_COPY,
  PAGE_SEO,
  PUBLISH_DATE,
  SHARE_IMAGE,
  SHARE_IMAGE_ALT,
  SHARE_IMAGE_HEIGHT,
  SHARE_IMAGE_WIDTH,
  SITE_URL,
  SIX_RULES,
  TOKEN_ROWS,
} from "@/lib/my-ai-read-old-notes";
import CopyPromptButton from "./CopyPromptButton";
import "./blog-post.css";

const absoluteShareImage = `${SITE_URL}${SHARE_IMAGE}`;

export const metadata: Metadata = {
  title: {
    absolute: PAGE_SEO.title,
  },
  description: PAGE_SEO.description,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "article",
    url: CANONICAL_URL,
    title: PAGE_SEO.title,
    description: PAGE_SEO.description,
    siteName: "Vimal Prasath",
    locale: "en_IN",
    publishedTime: PUBLISH_DATE,
    authors: ["Vimal Prasath"],
    images: [
      {
        url: absoluteShareImage,
        width: SHARE_IMAGE_WIDTH,
        height: SHARE_IMAGE_HEIGHT,
        alt: SHARE_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_SEO.title,
    description: PAGE_SEO.description,
    creator: "@codebyvimal",
    images: [absoluteShareImage],
  },
};

export default function MyAiReadOldNotesPage() {
  const blogPostingJsonLd = buildBlogPostingJsonLd();

  return (
    <div id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader active="blog" />
      <main id="main">
        <article className="container blog-article">
          <Link href="/blog/" className="blog-back-link">
            ← Back to blog
          </Link>

          <header className="blog-header">
            <h1 className="blog-title">{PAGE_COPY.title}</h1>
            <p className="blog-byline">{PAGE_COPY.byline}</p>
          </header>

          <section className="blog-section" id="the-problem">
            <SectionTitle>The problem</SectionTitle>
            <p>
              I was building My Tomato, a little pet tomato app. My loop was
              simple: use the app, plan changes, give the agent a new{" "}
              <code className="blog-inline-code">.md</code> file, and it saved
              it somewhere in the folder and started building.
            </p>
            <p>
              Then one day I asked it to check that things were correct. It read
              the <strong>older</strong>{" "}
              <code className="blog-inline-code">.md</code> files, treated them
              as true, and changed the code to match. My app went backwards.
            </p>
            <p>
              I wanted one source of truth that I could keep updating, without
              dumping everything into{" "}
              <code className="blog-inline-code">AGENTS.md</code> for the AI to
              read every time. I also wanted to <em>see</em> it: what is done,
              what is left, and what needs me.
            </p>
          </section>

          <section className="blog-section" id="what-i-did">
            <SectionTitle>What I did</SectionTitle>
            <p>
              I turned my notes into an Obsidian vault. One page per system or
              screen, all linked together.
            </p>

            <figure className="blog-figure">
              <Image
                src={GRAPH_IMAGE}
                alt={GRAPH_IMAGE_ALT}
                width={GRAPH_IMAGE_WIDTH}
                height={GRAPH_IMAGE_HEIGHT}
                loading="eager"
                className="blog-figure-img"
              />
            </figure>

            <ul className="blog-legend" aria-label="Graph color legend">
              {GRAPH_LEGEND.map((item) => (
                <li key={item.label} className="blog-legend-item">
                  <span
                    className="blog-legend-dot"
                    style={{ backgroundColor: item.color }}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>

            <p>
              Red is the hub and core pages, green is done, gold is in progress,
              slate is not started, blue is for v2, and purple needs a decision.
            </p>
          </section>

          <section className="blog-section" id="six-small-rules">
            <SectionTitle>Six small rules</SectionTitle>
            <ol className="blog-rules">
              {SIX_RULES.map((rule) => (
                <li key={rule.title} className="blog-rule">
                  <strong>{rule.title}</strong>{" "}
                  {"bodyPrefix" in rule ? (
                    <>
                      {rule.bodyPrefix}
                      <code className="blog-inline-code">{rule.code}</code>
                      {rule.bodySuffix}
                    </>
                  ) : (
                    rule.body
                  )}
                </li>
              ))}
            </ol>
            <p>
              Now I can run “grill me” sessions whenever I want, and the answers
              stay in the vault.
            </p>
          </section>

          <section className="blog-section" id="does-it-save-tokens">
            <SectionTitle>Does it save tokens?</SectionTitle>
            <p>
              These are estimates from word counts in my own repo. My heaviest
              feature pulls in four decision notes and still needs about{" "}
              <strong>13K tokens</strong>.
            </p>

            <div className="blog-table-wrap">
              <table className="blog-table">
                <thead>
                  <tr>
                    <th scope="col">What the agent reads</th>
                    <th scope="col">Tokens</th>
                    <th scope="col">Compared with the vault slice</th>
                  </tr>
                </thead>
                <tbody>
                  {TOKEN_ROWS.map((row) => (
                    <tr
                      key={row.what}
                      className={row.highlight ? "blog-table-highlight" : undefined}
                    >
                      <td>{row.what}</td>
                      <td className="blog-table-num">{row.tokens}</td>
                      <td className="blog-table-num">{row.comparison}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="blog-section" id="it-isnt-magic">
            <SectionTitle>It isn’t magic</SectionTitle>
            <p>
              No heavy plugins or special AI skills. Just Markdown, a few
              properties at the top of each note,{" "}
              <code className="blog-inline-code">[[links]]</code> and two small
              templates.
            </p>
            <p>
              It also needs upkeep, so I made that the agent’s job. My{" "}
              <code className="blog-inline-code">AGENTS.md</code> says:{" "}
              <strong>always update the vault</strong>. After each change, the
              agent updates the page, its status and its build log. I still
              check, because it can miss things. During a big redesign, many of
              my notes ended up “in progress” at once, and some loose reports
              still sit outside the vault.
            </p>
          </section>

          <section className="blog-section" id="try-it-tonight">
            <SectionTitle>Try it tonight</SectionTitle>
            <div className="blog-code-card">
              <div className="blog-code-bar">
                <span className="blog-code-label">folder layout</span>
              </div>
              <pre className="blog-pre">
                <code>{FOLDER_STRUCTURE}</code>
              </pre>
            </div>
            <p>
              Start with the hub and one feature. Add a page only when you need
              it.
            </p>
          </section>

          <section className="blog-section" id="prompt-for-your-agent">
            <SectionTitle>Prompt for your agent</SectionTitle>
            <p>
              Open your project, paste this into your coding agent, and answer
              its questions.
            </p>
            <div className="blog-code-card">
              <div className="blog-code-bar">
                <span className="blog-code-label">prompt</span>
                <CopyPromptButton text={AGENT_PROMPT} />
              </div>
              <pre className="blog-pre">
                <code>{AGENT_PROMPT}</code>
              </pre>
            </div>
          </section>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
