export const SITE_URL = "https://codebyvimal.github.io";
export const PAGE_PATH = "/blog/my-ai-read-old-notes/";
export const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;
export const PUBLISH_DATE = "2026-12-31";
export const PUBLISH_DATE_DISPLAY = "31 December 2026";
export const SHARE_IMAGE = "/assets/blog/my-ai-read-old-notes.png";
export const SHARE_IMAGE_WIDTH = 1200;
export const SHARE_IMAGE_HEIGHT = 627;
export const SHARE_IMAGE_ALT =
  "Card titled 'My AI read old notes and downgraded my app. How a linked vault fixed it.' next to a color-coded Obsidian graph view of linked project notes.";

export const GRAPH_IMAGE = "/assets/blog/obsidian-vault-graph.png";
export const GRAPH_IMAGE_WIDTH = 880;
export const GRAPH_IMAGE_HEIGHT = 665;
export const GRAPH_IMAGE_ALT =
  "Obsidian graph view of the My Tomato project vault showing color-coded linked notes centered around 00-HUB.";

export const PAGE_SEO = {
  title: "My AI Read Old Notes and Downgraded My App | Vimal Prasath",
  description:
    "How turning scattered project notes into a small linked Obsidian vault stopped my coding agent from reading outdated specs and cut context usage by up to 7.6x.",
};

export const PAGE_COPY = {
  title: "My AI read old notes and downgraded my app",
  byline: "By Vimal Prasath · 31 December 2026",
  summary:
    "How a linked Obsidian vault stopped my coding agent from treating outdated specs as true — and kept context down to ~13K tokens.",
};

export const GRAPH_LEGEND = [
  { color: "#e05252", label: "Hub & core pages" },
  { color: "#2ecc71", label: "Done" },
  { color: "#f5a623", label: "In progress" },
  { color: "#8e99a4", label: "Not started" },
  { color: "#2da8f2", label: "For v2" },
  { color: "#9b59f6", label: "Needs a decision" },
] as const;

export const SIX_RULES = [
  {
    title: "A router, not a dump.",
    bodyPrefix: "My ",
    code: "AGENTS.md",
    bodySuffix:
      " is 41 lines. It mainly says what to read, in order: hub, vision, the feature, then its linked decisions.",
  },
  {
    title: "Say what is dead.",
    body: "I keep a cut list and fixed words (“quest”, not “task”), so old ideas don’t creep back.",
  },
  {
    title: "Don’t guess. Ask me.",
    body: "When something is unclear, the agent stops and writes a question note with options, pros and cons, and a space for my decision. The question doesn’t disappear when the chat ends.",
  },
  {
    title: "Archive old specs.",
    bodyPrefix: "Replaced pages move to ",
    code: "99-Archive/",
    bodySuffix: ", which the agent is told to leave alone.",
  },
  {
    title: "Same shape for every feature.",
    body: "Status, connections, spec, acceptance criteria, and a short build log.",
  },
  {
    title: "A playbook for me too.",
    body: "Copy-paste prompts, and one slice of work at a time.",
  },
] as const;

export const TOKEN_ROWS = [
  {
    what: "Linked slice, heaviest feature",
    tokens: "~13K",
    comparison: "1×",
    highlight: true,
  },
  {
    what: "All active notes as one file",
    tokens: "~40K",
    comparison: "3.1× more",
    highlight: false,
  },
  {
    what: "Every project doc in one file",
    tokens: "~99K",
    comparison: "7.6× more",
    highlight: false,
  },
] as const;

export const FOLDER_STRUCTURE = `AGENTS.md        what to read, in what order
vault/
  00-HUB.md      links to everything
  Features/      one page each, with a status
  Decisions/     what you chose, and why
  Questions/     waiting for you
  99-Archive/    old specs, do not read`;

export const AGENT_PROMPT = `Set up a linked Markdown vault for this project, usable in Obsidian.

1. Read the code and existing docs first. Don't change any code.
   Where docs and code disagree, ask me which is right.
2. Create vault/00-HUB.md, plus Features/, Decisions/, Questions/
   and 99-Archive/. One page per feature, linked with [[wikilinks]].
3. Give each page a status tag: not-started, in-progress, done
   or needs-decision.
4. Each feature page has: Connections, Spec, Acceptance Criteria,
   Build Log.
5. List old docs you think are outdated. Move them to 99-Archive/
   only after I agree.
6. Write a short AGENTS.md (under 50 lines):
   - Read the hub, then the feature page, then its linked decisions.
   - Never read 99-Archive/ unless I ask.
   - If a product choice is unclear, stop, write a question page
     with options, and ask me.
   - Always update the vault after any change: spec, status and
     build log, in the same task.
7. Then grill me, one question at a time, about the biggest gaps.`;

export function buildBlogPostingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: PAGE_COPY.title,
    description: PAGE_SEO.description,
    image: `${SITE_URL}${SHARE_IMAGE}`,
    url: CANONICAL_URL,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": CANONICAL_URL,
    },
    author: {
      "@type": "Person",
      name: "Vimal Prasath",
      url: `${SITE_URL}/`,
    },
    datePublished: PUBLISH_DATE,
    dateModified: PUBLISH_DATE,
  };
}
