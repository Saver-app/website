import type { MetadataRoute } from "next";

import { MAX_RELEASE_NOTES_PER_PAGE, SITE_URL } from "@/constants";
import {
  readReleaseNoteFileInfoList,
  readTotalReleaseNotesPageCount,
} from "@/lib/release_notes_helpers";
import { TOPICS } from "@/lib/topics";

export const dynamic = "force-static";

/*
  `lastModified` is the day the words of a page last changed. Search engines go
  by it when they decide what to read again, but only while it holds true, so
  change it together with a page's text and leave it alone for anything else.
*/
const PUBLIC_ROUTES = [
  { path: "", lastModified: "2026-12-21" },
  { path: "/download", lastModified: "2026-12-21" },
  { path: TOPICS.toDoList.path, lastModified: "2026-12-21" },
  { path: TOPICS.bookmarkManager.path, lastModified: "2026-12-21" },
  { path: TOPICS.habitTracker.path, lastModified: "2026-12-21" },
  { path: TOPICS.discordBot.path, lastModified: "2026-12-21" },
  { path: TOPICS.remarkable.path, lastModified: "2026-12-21" },
  { path: "/support", lastModified: "2026-11-19" },
  { path: "/privacy", lastModified: "2026-11-19" },
  { path: "/terms", lastModified: "2026-11-19" },
  { path: "/return-policy", lastModified: "2026-11-19" },
  { path: "/data-request", lastModified: "2026-09-02" },
  { path: "/impressum", lastModified: "2026-11-19" },
  { path: "/credits", lastModified: "2026-11-19" },
] as const;

const TOPIC_PATHS: readonly string[] = Object.values(TOPICS).map(
  (topic) => topic.path,
);

function priorityOf(path: string) {
  if (path === "") {
    return 1;
  }

  return path === "/download" || TOPIC_PATHS.includes(path) ? 0.9 : 0.5;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [newestReleaseNote] = await readReleaseNoteFileInfoList();
  const releaseNotesPageCount = await readTotalReleaseNotesPageCount(
    MAX_RELEASE_NOTES_PER_PAGE,
  );

  /* Page 1 is the same page as /release-notes, so the numbers start at 2. */
  const releaseNotesPages = Array.from(
    { length: Math.max(1, releaseNotesPageCount) },
    (_, index) => ({
      path: index === 0 ? "/release-notes" : `/release-notes/${index + 1}`,
      /* A new note moves the older ones along, so every page changes with it. */
      lastModified: newestReleaseNote?.publishDate.toISOString().slice(0, 10),
    }),
  );

  return [...PUBLIC_ROUTES, ...releaseNotesPages].map(
    ({ path, lastModified }) => ({
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency: path.startsWith("/release-notes") ? "monthly" : "yearly",
      priority: priorityOf(path),
    }),
  );
}
