import type { Metadata } from "next";
import Link from "next/link";

import { DownloadActionButton } from "@/components/download_action_button/download_action_button";
import { PlatformActionButton } from "@/components/platform_action_button/platform_action_button";
import { TopicPage } from "@/components/topic_page/topic_page";
import { WEB_APP_URL } from "@/constants";
import { createPageMetadata } from "@/lib/site_metadata";
import { TOPICS } from "@/lib/topics";

export const metadata = createPageMetadata({
  title: "Flexible Habit Tracker App, Daily or Weekly | Saver",
  description:
    "Track habits every day, a few times a week, or on 5 days out of 15. A flexible habit tracker with streak freezes, free to use offline.",
  path: TOPICS.habitTracker.path,
}) satisfies Metadata;

export default function HabitTrackerPage() {
  return (
    <TopicPage
      topic={TOPICS.habitTracker}
      title="A habit tracker that leaves room for days off."
      intro="Choose how often a habit should happen, like 3 times a week or 5 days out of 15. Your streak goes on as long as you meet that goal."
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
          name="saver_habits"
          alt="Habits in Saver with their streaks: drink water, read 20 minutes, and meditate"
        />
      }
    >
      <TopicPage.Block title="Goals that fit your week.">
        <TopicPage.Facts
          facts={[
            {
              icon: "repeat",
              title: "Daily, weekly, or your own",
              description:
                "Every day, some days a week, or any number of days in a period of up to a year.",
            },
            {
              icon: "check_circle",
              title: "Several times a day",
              description:
                "Count up to the number you need, such as eight glasses of water.",
            },
            {
              icon: "calendar_month",
              title: "The month at a glance",
              description: "Open a habit’s calendar to see which days you did it.",
            },
            {
              icon: "notifications",
              title: "Reminders",
              description:
                "Pick the days and times, or let Saver learn when you usually do it. Reminders ring on iPhone and iPad.",
            },
            {
              icon: "group",
              title: "Shared habits",
              description:
                "Keep a habit in a shared space and log it together. You decide who can see it.",
            },
            {
              icon: "cloud_off",
              title: "Works offline",
              description: "Log a habit without internet and without an account.",
            },
          ]}
        />
      </TopicPage.Block>

      <TopicPage.Block title="Good to know.">
        <TopicPage.Notes
          notes={[
            {
              title: "Is the habit tracker free?",
              body: (
                <>
                  Yes. On your phone or tablet you can track as many habits as
                  you like, without an account. A free account syncs 3 active
                  habits, <Link href="/#pricing">Plus and Pro</Link> sync 15 and 50.
                </>
              ),
            },
            {
              title: "What happens when I miss a day?",
              body: "Nothing, as long as you still reach your goal. With 5 days out of 15, you can skip ten and keep the streak.",
            },
            {
              title: "Are there streak freezes?",
              body: "Yes, for daily habits on iPhone and iPad. Every 7 days in a row earn one, you can hold two, and a missed day uses one instead of ending your streak.",
            },
            {
              title: "Is there a to-do list in the same app?",
              body: "Yes. Tasks, bookmarks, and habits share the same spaces, so your training days sit next to the packing list and the route links for the race.",
            },
          ]}
        />
      </TopicPage.Block>
    </TopicPage>
  );
}
