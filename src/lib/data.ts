export const github = "https://github.com/codebyvimal";
export const email = "vimworks.ai@gmail.com";

export type ProjectItem = {
  title: string;
  summary: string;
  tech: readonly string[];
  cover: string;
  url: string;
  isPrivate?: boolean;
  statusLabel?: string;
};

export const projects: readonly ProjectItem[] = [
  {
    title: "Omarchy Focus Gate",
    summary: "A Linux desktop plugin that unlocks gaming after a study session.",
    tech: ["Shell", "Linux", "Omarchy"],
    cover: "/projects/focus.webp",
    url: github + "/omarchy-focus-gate",
  },
  {
    title: "Stash App",
    summary: "A personal productivity and self-gamification app that turns everyday tasks into a rewarding personal economy.",
    tech: ["React", "TypeScript", "Tailwind", "Supabase"],
    cover: "/projects/stash.webp",
    url: github + "/stash",
  },
  {
    title: "Day Journal",
    summary: "An offline Android journal for daily tasks, habits, and time blocks with a long-press radial Compass — built without streaks or guilt.",
    tech: ["Kotlin", "Jetpack Compose", "Android"],
    cover: "/projects/day-journal.webp",
    url: github + "/day-journal",
    isPrivate: true,
    statusLabel: "Private · Building",
  },
  {
    title: "Deep Work Tracker",
    summary: "A command-line journal for focused work sessions. My final project for CS50P.",
    tech: ["Python", "CLI"],
    cover: "/projects/deep-work.webp",
    url: github + "/CS50_Public_Learning/tree/main/Final%20Project",
  },
];
