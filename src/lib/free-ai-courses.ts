export type CourseImageTone = "purple" | "white" | "black" | "violet";

export interface CourseCardItem {
  id: string;
  title: string;
  provider: string;
  description: string;
  tag: string;
  note?: string;
  url: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageTone: CourseImageTone;
  imageFit: "contain" | "cover";
  imageAlt: string;
}

export interface CourseStep {
  id: string;
  heading: string;
  lead: string;
  courses: CourseCardItem[];
}

export interface ExtraResource {
  label: string;
  url: string;
}

export const SITE_URL = "https://codebyvimal.github.io";
export const PAGE_PATH = "/blog/free-ai-courses/";
export const CANONICAL_URL = `${SITE_URL}${PAGE_PATH}`;
export const PUBLISH_DATE = "2026-12-28";

export const PAGE_SEO = {
  title: "Free AI Courses for First-Year Students (Beginner Path) | Vimal Prasath",
  description:
    "A simple four-step path of free AI courses for first-year students: understand AI, use it, learn Python and machine learning, then build agents.",
};

export const OG_IMAGE = {
  path: "/blog/free-ai-courses-og.png",
  url: `${SITE_URL}/blog/free-ai-courses-og.png`,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "Start Learning AI: A Free Path for First-Years — 1. Understand, 2. Use, 3. Code, 4. Build, by Vimal Prasath.",
};

export const PAGE_COPY = {
  title: "Start Learning AI: A Free Path for First-Years",
  byline: "By Vimal Prasath · Last checked 28 December 2026",
  intro:
    "You don't need to know coding to start. Follow these four steps in order, and build something small along the way. All the courses on the cards are free.",
  wantMoreHeading: "Want more?",
  closingLine:
    "Don't collect certificates. Finish one course, then build one small thing with it.",
};

export const COURSE_STEPS: CourseStep[] = [
  {
    id: "understand",
    heading: "1. Understand",
    lead: "Learn what AI is before using it.",
    courses: [
      {
        id: "introduction-to-ai",
        title: "Introduction to AI",
        provider: "University of Helsinki and MinnaLearn",
        description: "What AI can and can't do, with no coding or heavy maths.",
        tag: "Certificate",
        url: "https://course.elementsofai.com/",
        image: "/assets/aistudio/image_ac97516d.png",
        imageWidth: 1326,
        imageHeight: 630,
        imageTone: "purple",
        imageFit: "contain",
        imageAlt:
          "Introduction to AI course chapters showing What is AI?, AI problem solving, and Real world AI.",
      },
    ],
  },
  {
    id: "use",
    heading: "2. Use",
    lead: "Pick any one to start.",
    courses: [
      {
        id: "intro-generative-ai",
        title: "Introduction to Generative AI",
        provider: "Google",
        description: "A short first look at how generative AI works.",
        tag: "Badge",
        url: "https://www.skills.google/paths/118/course_templates/536",
        image: "/assets/aistudio/image_05c0ba01.png",
        imageWidth: 1250,
        imageHeight: 655,
        imageTone: "white",
        imageFit: "contain",
        imageAlt: "Intro to Gen AI course banner from Google Skills.",
      },
      {
        id: "ai-fluency-students",
        title: "AI Fluency for Students",
        provider: "Anthropic",
        description: "Use AI to learn better without letting it think for you.",
        tag: "Certificate",
        url: "https://academy.claude.com/courses/ai-fluency-for-students",
        image: "/assets/aistudio/image_578f4309.png",
        imageWidth: 999,
        imageHeight: 409,
        imageTone: "black",
        imageFit: "contain",
        imageAlt: "AI Fluency for students course overview on Claude Academy.",
      },
      {
        id: "ai-foundations",
        title: "AI Foundations",
        provider: "OpenAI Academy",
        description: "Everyday AI skills with ChatGPT. Pass the quiz to earn the badge.",
        tag: "Badge",
        url: "https://academy.openai.com/public/courses/ai-foundations-dnq5w",
        image: "/assets/aistudio/image_c727ddc0.png",
        imageWidth: 701,
        imageHeight: 398,
        imageTone: "violet",
        imageFit: "cover",
        imageAlt: "AI Foundations learning path banner on OpenAI Academy.",
      },
    ],
  },
  {
    id: "code",
    heading: "3. Code",
    lead: "Do these two in order.",
    courses: [
      {
        id: "intro-programming",
        title: "Intro to Programming",
        provider: "Kaggle Learn",
        description: "Your first Python, right in the browser.",
        tag: "Certificate",
        url: "https://www.kaggle.com/learn/intro-to-programming",
        image: "/assets/aistudio/image_6946d09c.png",
        imageWidth: 557,
        imageHeight: 267,
        imageTone: "white",
        imageFit: "contain",
        imageAlt: "Intro to Programming course header on Kaggle Learn.",
      },
      {
        id: "intro-ml",
        title: "Intro to Machine Learning",
        provider: "Kaggle Learn",
        description: "Build your first model and check how good it is.",
        tag: "Certificate",
        url: "https://www.kaggle.com/learn/intro-to-machine-learning",
        image: "/assets/aistudio/image_d87dab9c.png",
        imageWidth: 556,
        imageHeight: 258,
        imageTone: "white",
        imageFit: "contain",
        imageAlt: "Intro to Machine Learning course header on Kaggle Learn.",
      },
    ],
  },
  {
    id: "build",
    heading: "4. Build",
    lead: "Try this after you know basic Python.",
    courses: [
      {
        id: "ai-agents-vibe-coding",
        title: "5-Day AI Agents: Intensive Vibe Coding Course",
        provider: "Google and Kaggle",
        description: "Build AI agents by describing what you want in plain language.",
        tag: "No certificate (self-paced)",
        url: "https://www.kaggle.com/competitions/5-day-ai-agents-intensive-vibecoding-course-with-google",
        image: "/assets/aistudio/image_1c4a8553.png",
        imageWidth: 1092,
        imageHeight: 433,
        imageTone: "white",
        imageFit: "contain",
        imageAlt: "5-Day AI Agents: Intensive Vibe Coding Course With Google on Kaggle.",
      },
    ],
  },
];

export const EXTRA_RESOURCES: ExtraResource[] = [
  {
    label: "Google Machine Learning Crash Course",
    url: "https://developers.google.com/machine-learning/crash-course",
  },
  {
    label: "Microsoft Generative AI for Beginners",
    url: "https://github.com/microsoft/generative-ai-for-beginners",
  },
  {
    label: "AI for Everyone, DeepLearning.AI (certificate usually paid)",
    url: "https://www.deeplearning.ai/courses/ai-for-everyone",
  },
];

export function isValidExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function findUnfilledPlaceholders(): string[] {
  const placeholders: string[] = [];
  for (const step of COURSE_STEPS) {
    for (const course of step.courses) {
      if (!isValidExternalUrl(course.url)) {
        placeholders.push(course.url);
      }
      if (course.note) {
        const matches = course.note.match(/\[[A-Z0-9 _-]+\]/g);
        if (matches) {
          placeholders.push(...matches);
        }
      }
    }
  }
  return placeholders;
}

export function buildBlogPostingJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: PAGE_COPY.title,
    description: PAGE_SEO.description,
    image: OG_IMAGE.url,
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
