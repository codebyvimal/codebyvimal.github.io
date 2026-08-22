export const siteProgress = {
  label: "16-Week DSA Mastery",
  current: 3,
  total: 16,
  unit: "weeks",
} as const;

export const projects = [
  {
    title: "Deep Work Tracker",
    description: "A Python CLI tool to track focused work sessions — built as a final project for CS50P.",
    tags: ["Python", "CLI"],
    status: "done",
    link: "#",
  },
  {
    title: "Project W",
    description: 'An AI-driven task and quest recommender — "Duolingo, but for real life."',
    tags: ["AI Agents", "Python"],
    status: "building",
    link: "#",
  },
  {
    title: "Git Clone",
    description: "A small Git clone built from scratch in C/C++ to prove low-level fundamentals.",
    tags: ["C", "C++"],
    status: "building",
    link: "#",
  },
];

export const certifications = [
  {
    title: "5-Day AI Agents: Intensive Vibe Coding Course",
    issuer: "Kaggle × Google (Google ADK)",
  },
  {
    title: "CS50's Introduction to Programming with Python (CS50P)",
    issuer: "Harvard University",
  },
];

export const experience = [
  {
    title: "Blog Writing Intern",
    company: "Track My Academy (TMA)",
    type: "Hybrid",
    date: "Jan 2026 – Apr 2026",
    description: "First real exposure to a startup environment.",
  },
];

export const education = [
  {
    degree: "B.Tech, CSE (AI & ML)",
    institution: "VELS University (VISTAS)",
    date: "Aug 2025 – Jun 2029",
  },
];

export const currently = [
  "Running a 16-week public DSA mastery plan (Abdul Bari + LeetCode)",
  "Learning C/C++ alongside DSA for low-level fundamentals",
  "Competing in Kaggriculture (Kaggle agent competition)",
];
