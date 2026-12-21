import type { Metadata } from "next";
import Link from "next/link";

import { DownloadActionButton } from "@/components/download_action_button/download_action_button";
import { PlatformActionButton } from "@/components/platform_action_button/platform_action_button";
import { TopicPage } from "@/components/topic_page/topic_page";
import { createPageMetadata } from "@/lib/site_metadata";
import { TOPICS } from "@/lib/topics";

export const metadata = createPageMetadata({
  title: "Bookmark Manager for Safari, Chrome & Phone | Saver",
  description:
    "Save links from any app, Safari, or Chrome and sort them into folders. A bookmark manager you can share, and free to use offline without an account.",
  path: TOPICS.bookmarkManager.path,
}) satisfies Metadata;

export default function BookmarkManagerPage() {
  return (
    <TopicPage
      topic={TOPICS.bookmarkManager}
      title="A bookmark manager for your phone and browser."
      intro="Save a link from any app, sort it into a folder, and open it again on your phone or computer."
      actions={
        <>
          <PlatformActionButton size="medium" />
          <DownloadActionButton
            href="/download#extensions"
            label="Get the browser extension"
            size="medium"
            showAppleLogo={false}
            variant="secondary"
            openInNewTab={false}
          />
        </>
      }
      note="Free offline. No account required."
      media={
        <TopicPage.Phone
          name="saver_bookmark_folders"
          alt="Bookmarks in Saver, sorted into the folders To watch, Recipes, and Uni"
        />
      }
    >
      <TopicPage.Block title="Save now, open later.">
        <TopicPage.Facts
          facts={[
            {
              icon: "ios_share",
              title: "From any app",
              description:
                "Tap Share on your phone and pick Saver. The link goes into the space you choose.",
            },
            {
              icon: "extension",
              title: "From Safari and Chrome",
              description:
                "Save the page you are on from the toolbar, or right-click a link to save it without opening it.",
            },
            {
              icon: "folder",
              title: "Folders",
              description:
                "Sort links by topic, and put folders inside folders when one gets too full.",
            },
            {
              icon: "group",
              title: "Shared bookmarks",
              description:
                "Collect links with others in a shared space, for a trip, a course, or your household.",
            },
            {
              icon: "notifications",
              title: "Reminders for links",
              description:
                "No time right now? Set a reminder on your iPhone or iPad and Saver brings the link back.",
            },
            {
              icon: "check_circle",
              title: "Next to your tasks",
              description:
                "The booking link sits beside the packing list it belongs to, not in a separate app.",
            },
          ]}
        />
      </TopicPage.Block>

      <TopicPage.Block title="Good to know.">
        <TopicPage.Notes
          notes={[
            {
              title: "Is the bookmark manager free?",
              body: (
                <>
                  Yes. On your phone or tablet you can save as many links as you
                  like, without an account. A free account syncs 25 bookmarks,{" "}
                  <Link href="/#pricing">Plus and Pro</Link> sync 300 and 1,500.
                </>
              ),
            },
            {
              title: "Does Saver keep a copy of the page?",
              body: "No. It saves the link and its title, not the page itself, and there is no reader view.",
            },
            {
              title: "How do my bookmarks get onto my computer?",
              body: "Create a free account in the app and sign in to the web app with it. The browser extensions use the same account, so a link saved in Chrome is on your phone as well.",
            },
          ]}
        />
      </TopicPage.Block>
    </TopicPage>
  );
}
