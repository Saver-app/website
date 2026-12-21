import type { MATERIAL_SYMBOLS } from "@/constants";

export interface Topic {
  path: string;
  name: string;
  summary: string;
  icon: (typeof MATERIAL_SYMBOLS)[number];
}

/*
  The pages about one part of Saver each. The home page answers "what is
  Saver", and someone who searches for a habit tracker or a Discord bot is not
  asking that, so each of these has a page of its own that does answer it.

  Keep the list short and every page written by hand. A row of near-identical
  pages made from a template is what search engines count as spam.
*/
export const TOPICS = {
  toDoList: {
    path: "/to-do-list",
    name: "To-do list",
    summary: "Lists, subtasks, reminders, and a timer for focused work.",
    icon: "check_circle",
  },
  bookmarkManager: {
    path: "/bookmark-manager",
    name: "Bookmark manager",
    summary: "Links from any app or browser, sorted into folders.",
    icon: "bookmark_add",
  },
  habitTracker: {
    path: "/habit-tracker",
    name: "Habit tracker",
    summary: "Goals like 5 days out of 15, not only every day.",
    icon: "repeat",
  },
  discordBot: {
    path: "/discord-bot",
    name: "Discord bot",
    summary: "Save messages as tasks and their links as bookmarks.",
    icon: "smart_toy",
  },
  remarkable: {
    path: "/remarkable",
    name: "reMarkable",
    summary: "Your tasks, bookmarks, and habits on the paper tablet.",
    icon: "tablet_mac",
  },
} as const satisfies Record<string, Topic>;
