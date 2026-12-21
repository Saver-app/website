import type { Metadata } from "next";
import Link from "next/link";

import { DownloadActionButton } from "@/components/download_action_button/download_action_button";
import { PlatformActionButton } from "@/components/platform_action_button/platform_action_button";
import { TopicPage } from "@/components/topic_page/topic_page";
import { WEB_APP_URL } from "@/constants";
import { createPageMetadata } from "@/lib/site_metadata";
import { TOPICS } from "@/lib/topics";

export const metadata = createPageMetadata({
  title: "Shared To-Do List App, Free and Offline | Saver",
  description:
    "A to-do list app with lists, subtasks, reminders, and a focus timer. Share lists with others, or use it offline for free without an account.",
  path: TOPICS.toDoList.path,
}) satisfies Metadata;

export default function ToDoListPage() {
  return (
    <TopicPage
      topic={TOPICS.toDoList}
      title="A to-do list you can share."
      intro="Write down what needs doing, sort it into lists, and work through it alone or together. Links and habits for the same plan sit right next to it."
      actions={
        <>
          <PlatformActionButton size="medium" />
          <DownloadActionButton
            href={WEB_APP_URL}
            label="Open web app"
            size="medium"
            showAppleLogo={false}
            variant="secondary"
          />
        </>
      }
      note="Free offline. No account required."
      media={
        <TopicPage.Phone
          name="saver_tasks"
          alt="A to-do list in Saver with a shopping list, open tasks, and a subtask"
        />
      }
    >
      <TopicPage.Block title="Simple on purpose.">
        <TopicPage.Facts
          facts={[
            {
              icon: "list",
              title: "Lists and subtasks",
              description:
                "Group tasks into lists, break big ones into subtasks, and put everything in the order you want.",
            },
            {
              icon: "group",
              title: "Shared lists",
              description:
                "Invite people to a space with a link. You decide what they can see and whether they can edit it.",
            },
            {
              icon: "notifications",
              title: "Reminders",
              description:
                "Set a date and time, or repeat on the weekdays you pick. Reminders ring on iPhone and iPad.",
            },
            {
              icon: "timer",
              title: "Focus mode",
              description:
                "Work through one task or a whole list with a timer, and see in the calendar where your time went. On iPhone, iPad, and the web.",
            },
            {
              icon: "ios_share",
              title: "Tasks from other apps",
              description:
                "Turn a web page, a note, or a Discord message into a task without switching apps.",
            },
            {
              icon: "cloud_off",
              title: "Works offline",
              description:
                "Your lists need no internet and no account. Sign in when you want to sync or share them.",
            },
          ]}
        />
      </TopicPage.Block>

      <TopicPage.Block title="Good to know.">
        <TopicPage.Notes
          notes={[
            {
              title: "Is the to-do list free?",
              body: (
                <>
                  Yes. On your phone or tablet it is free and unlimited, without
                  an account. A free account syncs 75 tasks across your devices
                  and lets you share with 2 other people.{" "}
                  <Link href="/#pricing">Plus and Pro</Link> raise those limits.
                </>
              ),
            },
            {
              title: "Can I share a single list?",
              body: "You share a space rather than one list. Create a space for what you plan together, like groceries or a trip, and the people you invite see the lists inside it.",
            },
            {
              title: "Does it run on my computer?",
              body: "Yes, in the browser on Mac, Windows, and Linux. Sign in to the web app and your synced lists are there.",
            },
          ]}
        />
      </TopicPage.Block>
    </TopicPage>
  );
}
