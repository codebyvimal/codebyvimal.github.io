export const github = "https://github.com/codebyvimal";
export const email = "vimworks.ai@gmail.com";

export const projects = [
  {
    title: "Omarchy Focus Gate",
    summary: "A Linux desktop plugin that unlocks gaming after a study session.",
    tech: ["Shell", "Linux", "Omarchy"],
    cover: "/projects/focus.webp",
    url: github + "/omarchy-focus-gate",
  },
  {
    title: "GitCanvas",
    summary: "Design a GitHub stats card and copy the code into your profile.",
    tech: ["Python"],
    cover: "/projects/gitcanvas.webp",
    url: github + "/GitCanvas",
  },
  {
    title: "Deep Work Tracker",
    summary: "A command-line journal for focused work sessions. My final project for CS50P.",
    tech: ["Python", "CLI"],
    cover: "/projects/deep-work.webp",
    url: github + "/CS50_Public_Learning/tree/main/Final%20Project",
  },
] as const;
