import type { Metadata } from "next";

import { DownloadActionButton } from "@/components/download_action_button/download_action_button";
import { TopicPage } from "@/components/topic_page/topic_page";
import { createPageMetadata } from "@/lib/site_metadata";
import { TOPICS } from "@/lib/topics";

const SETUP_GUIDE_URL = "https://docs.saver-app.com/remarkable";
const VIDEO_URL = "https://www.youtube.com/watch?v=3qhMuqKFcDs";
const SOURCE_URL = "https://github.com/Saver-app/saver-remarkable";

export const metadata = createPageMetadata({
  title: "reMarkable To-Do List App with Phone Sync | Saver",
  description:
    "See, add, and check off your to-dos on a reMarkable 2 or Paper Pro, in sync with your phone. Saver for reMarkable is free and open source.",
  path: TOPICS.remarkable.path,
}) satisfies Metadata;

export default function RemarkablePage() {
  return (
    <TopicPage
      topic={TOPICS.remarkable}
      title="Your to-do list on reMarkable."
      intro="Saver brings your tasks, bookmarks, and habits to the tablet. Check something off there and it is done on your phone, too."
      actions={
        <>
          <DownloadActionButton
            href={SETUP_GUIDE_URL}
            label="Open the setup guide"
            size="medium"
            showAppleLogo={false}
          />
          <DownloadActionButton
            href={VIDEO_URL}
            label="Watch the video"
            size="medium"
            showAppleLogo={false}
            variant="secondary"
          />
        </>
      }
      note="Free and open source. Needs a Saver account."
      media={
        <TopicPage.Card
          groups={[
            {
              title: "What you need",
              rows: [
                {
                  term: "Tablet",
                  description: "reMarkable 2 or Paper Pro",
                },
                {
                  term: "Access",
                  description: "Root SSH, on Paper Pro through Developer Mode",
                },
                {
                  term: "Installer",
                  description: "Vellum, set up from Mac, Windows, or Linux",
                },
                {
                  term: "Connection",
                  description: "Wi-Fi on the tablet",
                },
              ],
            },
            {
              title: "Then install it with Vellum",
              rows: [{ term: <code>vellum add saver-remarkable</code> }],
            },
          ]}
        />
      }
    >
      <TopicPage.Block title="Your spaces, on paper.">
        <TopicPage.Facts
          facts={[
            {
              icon: "check_circle",
              title: "Tasks and lists",
              description:
                "Add, edit, and check off tasks, with their lists and subtasks.",
            },
            {
              icon: "draw",
              title: "Handwriting to task",
              description:
                "Select a note with the lasso and send it to Saver as a task. This is an optional add-on for reMarkable OS 3.26 and 3.27.",
            },
            {
              icon: "repeat",
              title: "Habits",
              description: "Log today’s habits and see your streaks.",
            },
            {
              icon: "bookmark_add",
              title: "Bookmarks",
              description: "Look through your saved links and their folders.",
            },
            {
              icon: "qr_code",
              title: "Linked with a code",
              description:
                "Scan the QR code on the tablet or type its 8 characters. You never enter a password there.",
            },
          ]}
        />
      </TopicPage.Block>

      <TopicPage.Block title="Before you install.">
        <TopicPage.Notes
          notes={[
            {
              title: "It is a community mod",
              body: (
                <>
                  We make <a href={SOURCE_URL}>Saver for reMarkable</a>{" "}
                  ourselves, on top of the community projects xovi and AppLoad.
                  It is not made or supported by reMarkable, and you install it
                  at your own risk.
                </>
              ),
            },
            {
              title: "Developer Mode resets the tablet",
              body: "Paper Pro needs Developer Mode, which erases the tablet and weakens its security. Sync or back up first. reMarkable 2 does not need it.",
            },
            {
              title: "It needs Wi-Fi",
              body: "The tablet loads and saves over Wi-Fi and keeps no offline copy. Changes from your phone show up when you open Saver or tap Refresh.",
            },
          ]}
        />
      </TopicPage.Block>

      <TopicPage.Block title="Good to know.">
        <TopicPage.Notes
          notes={[
            {
              title: "Which reMarkable tablets work?",
              body: "reMarkable 2 and Paper Pro are tested. The package also installs on reMarkable 1 and Paper Pure, but nobody has confirmed those yet. Paper Pro Move needs a build from source.",
            },
            {
              title: "Can a reMarkable update break it?",
              body: "Yes, that can happen. The setup guide lists the versions we tested, so compare them before you update the tablet.",
            },
          ]}
        />
      </TopicPage.Block>
    </TopicPage>
  );
}
