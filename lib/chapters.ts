export type ChapterMeta = {
  number: string;
  label: string;
  title: string;
};

export const chapters = {
  prologue: {
    number: "I",
    label: "Prologue",
    title: "Introduction",
  },
  about: {
    number: "II",
    label: "About",
    title: "Who I am",
  },
  journey: {
    number: "III",
    label: "Journey",
    title: "How I got here",
  },
  projects: {
    number: "IV",
    label: "Projects",
    title: "What I built",
  },
  skills: {
    number: "V",
    label: "Skills",
    title: "What I use",
  },
  contact: {
    number: "VI",
    label: "Contact",
    title: "What's next",
  },
} satisfies Record<string, ChapterMeta>;
