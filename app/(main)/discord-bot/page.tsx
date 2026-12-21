import type { Metadata } from "next";
import Link from "next/link";

import { DownloadActionButton } from "@/components/download_action_button/download_action_button";
import { TopicPage } from "@/components/topic_page/topic_page";
import { DISCORD_BOT_URL } from "@/constants";
import { createPageMetadata } from "@/lib/site_metadata";
import { TOPICS } from "@/lib/topics";

export const metadata = createPageMetadata({
  title: "Discord To-Do List Bot: Save Messages as Tasks | Saver",
  description:
    "Save Discord messages as tasks and links as bookmarks, and open your to-do list with a slash command. Add the bot to a server or to your account.",
  path: TOPICS.discordBot.path,
}) satisfies Metadata;

export default function DiscordBotPage() {
  return (
    <TopicPage
      topic={TOPICS.discordBot}
      title="A Discord bot for your to-do list and bookmarks."
      intro="Save a message as a task, keep its link as a bookmark, and open your lists without leaving the chat. It all syncs with the Saver app."
      actions={
        <>
          <DownloadActionButton
            href={DISCORD_BOT_URL}
            label="Add to Discord"
            size="medium"
            showAppleLogo={false}
          />
          <DownloadActionButton
            href="https://docs.saver-app.com/discord-bot"
            label="Read the setup guide"
            size="medium"
            showAppleLogo={false}
            variant="secondary"
          />
        </>
      }
      note="Free. Needs a Saver account."
      media={
        <TopicPage.Card
          groups={[
            {
              title: "Right-click a message",
              rows: [
                { term: "Save as todo", description: "Makes it a task" },
                {
                  term: "Save first link as bookmark",
                  description: "Keeps the link",
                },
                {
                  term: "Save to bot DMs",
                  description: "Sends you a copy",
                },
              ],
            },
            {
              title: "Or type a command",
              rows: [
                {
                  term: <code>/todos</code>,
                  description: "Opens your tasks",
                },
                {
                  term: <code>/bookmarks</code>,
                  description: "Opens your bookmarks",
                },
                {
                  term: <code>/create todo</code>,
                  description: "Adds a new task",
                },
                {
                  term: <code>/create bookmark</code>,
                  description: "Adds a link with a title",
                },
              ],
            },
          ]}
        />
      }
    >
      <TopicPage.Block title="For the things that come up in chat.">
        <TopicPage.Facts
          facts={[
            {
              icon: "check_circle",
              title: "Messages become tasks",
              description:
                "Right-click a message, or press and hold it on your phone, and choose Save as todo.",
            },
            {
              icon: "list",
              title: "Lists in the chat",
              description:
                "Browse a space and check tasks off right in Discord. Only you see the answer.",
            },
            {
              icon: "group",
              title: "One list for the group",
              description:
                "Invite the others to a space and let them add to the same list, from Discord or the app.",
            },
            {
              icon: "forum",
              title: "Servers and direct messages",
              description:
                "Add the bot to a server for everyone, or only to your own account and use it in any chat.",
            },
            {
              icon: "star",
              title: "Your server’s look",
              description:
                "With Pro, the bot can carry its own name, avatar, banner, and bio on your server.",
            },
          ]}
        />
      </TopicPage.Block>

      <TopicPage.Block title="Set up in three steps.">
        <TopicPage.Steps
          steps={[
            {
              title: "Add the bot",
              description:
                "Choose Add to Server, or Add to My Apps to keep it to your account.",
            },
            {
              title: "Link your account",
              description:
                "In the Saver web app, open Settings and choose Log in with Discord.",
            },
            {
              title: "Pick a space",
              description:
                "Type /settings in Discord and set the space new items go to.",
            },
          ]}
        />
      </TopicPage.Block>

      <TopicPage.Block title="Good to know.">
        <TopicPage.Notes
          notes={[
            {
              title: "Is the Discord bot free?",
              body: (
                <>
                  Yes. It works with a free Saver account, which syncs 75 tasks
                  and 25 bookmarks. <Link href="/#pricing">Plus and Pro</Link> sync
                  more, and Pro adds the custom look for your server.
                </>
              ),
            },
            {
              title: "Does the bot read our messages?",
              body: "No, it does not listen in. Discord sends it the command you type or the one message you pick.",
            },
            {
              title: "Does everyone on the server need Saver?",
              body: "Only the people who want to save or open something. Each of them links their own Saver account.",
            },
          ]}
        />
      </TopicPage.Block>
    </TopicPage>
  );
}
