import {
  BODY_FONT,
  DISCORD_INVITE_URL,
  DOCS_URL,
  GITHUB_URL,
  INSTAGRAM_URL,
  PATREON_URL,
  REDDIT_URL,
  SITE_NAME,
  SITE_URL,
  THEME,
  WEB_APP_URL,
  FEEDBACK_URL,
  TRANSLATE_URL,
  X_URL,
  YOUTUBE_URL,
} from "@/constants";
import type { Metadata, Viewport } from "next";

import { DownloadActionButton } from "@/components/download_action_button/download_action_button";
import { Navbar } from "@/components/navbar/navbar";
import { PlatformActionButton } from "@/components/platform_action_button/platform_action_button";
import { ThemeStyle } from "@/components/theme_style/theme_style";
import { Wordmark } from "@/components/wordmark/wordmark";
import "@/global.css";
import { ThemeProvider } from "@/providers/theme_provider";
import { MultiColumnFooter } from "@/components/multi_column_footer/multi_column_footer";
import { DEVICES } from "@/lib/devices";
import { createPageMetadata } from "@/lib/site_metadata";
import { TOPICS } from "@/lib/topics";
import styles from "./layout.module.css";

const NAV_FEATURES = [
  {
    label: "Tasks",
    description: "Lists, subtasks and reminders",
    href: TOPICS.toDoList.path,
    icon: TOPICS.toDoList.icon,
  },
  {
    label: "Bookmarks",
    description: "Links from any app, in folders",
    href: TOPICS.bookmarkManager.path,
    icon: TOPICS.bookmarkManager.icon,
  },
  {
    label: "Habits",
    description: "Streaks with a goal you set",
    href: TOPICS.habitTracker.path,
    icon: TOPICS.habitTracker.icon,
  },
  {
    label: "Spaces",
    description: "Keep one to yourself, share the next",
    href: `${DOCS_URL}/features/spaces`,
    external: true,
    icon: "workspaces",
  },
] as const;

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  ...createPageMetadata({
    /*
      "Saver" alone is a common word, so people look for "saver app", and those
      who do not know the name look for a "to-do list and habit tracker".
    */
    title: "Saver App: To-Do List, Habit Tracker & Bookmarks",
    /*
      Kept under about 155 characters, which is where a search result cuts a
      description off, and written with the words people search an app like
      this by.
    */
    description:
      "A to-do list, bookmark manager, and habit tracker in one app. Save from any app or browser, share spaces, and sync across your devices. Free to use offline.",
    path: "/",
  }),
} satisfies Metadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1.0,
  /* Tints the browser's own bars on a phone to match the page in either theme. */
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0b0c" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme={THEME}
      className={BODY_FONT.variable}
    >
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" sizes="96x96" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        {/*
          Tells AI agents where the site's summary for language models is,
          the way the llms.txt proposal asks for it.
        */}
        <link rel="describedby" href="/llms.txt" />

        <ThemeStyle />
      </head>
      <body>
        <ThemeProvider>
          <Navbar
            logo={<Wordmark className={styles.navbarLogo} />}
            features={NAV_FEATURES}
            devices={DEVICES}
            links={[
              { label: "Pricing", href: "#pricing" },
              { label: "Docs", href: DOCS_URL, external: true },
            ]}
            action={<PlatformActionButton label="Get the app" keepLabel />}
            mobileAction={
              <DownloadActionButton
                href={WEB_APP_URL}
                label="Open web app"
                showAppleLogo={false}
                variant="secondary"
              />
            }
          />

          <main className={styles.main}>{children}</main>

          {/*
            There is also a <MultiColumnFooter> component available
            in case you need more space for links.
          */}
          <MultiColumnFooter
            footnoteLeading={<span>© 2026 Paul Gerling</span>}
            footnoteTrailing={<a href="/credits">Credits</a>}
          >
            {/*
              "Documentation" leads to the same place as the navbar's
              "Docs". The navbar is on every page too, and a link checker
              counts a text used twice as a duplicate.
            */}
            <MultiColumnFooter.Column
              title="Saver"
              links={[
                { label: "Web app", href: WEB_APP_URL, external: true },
                { label: "Mobile apps", href: "/download#mobile" },
                { label: "Browser extensions", href: "/download#extensions" },
                { label: "Release notes", href: "/release-notes" },
                { label: "Documentation", href: DOCS_URL, external: true },
              ]}
            />
            <MultiColumnFooter.Column
              title="Features"
              links={[
                { label: "To-do list", href: TOPICS.toDoList.path },
                { label: "Bookmark manager", href: TOPICS.bookmarkManager.path },
                { label: "Habit tracker", href: TOPICS.habitTracker.path },
                { label: "Discord bot", href: TOPICS.discordBot.path },
                { label: "reMarkable", href: TOPICS.remarkable.path },
              ]}
            />
            <MultiColumnFooter.Stack>
              <MultiColumnFooter.Column
                title="Community"
                links={[
                  { label: "Discord", href: DISCORD_INVITE_URL, external: true },
                  { label: "Reddit", href: REDDIT_URL, external: true },
                  { label: "Patreon", href: PATREON_URL, external: true },
                  { label: "Help translate", href: TRANSLATE_URL, external: true },
                ]}
              />
              <MultiColumnFooter.Column
                title="Support"
                links={[
                  { label: "Contact us", href: "/support" },
                  { label: "Feedback and roadmap", href: FEEDBACK_URL, external: true },
                ]}
              />
            </MultiColumnFooter.Stack>
            <MultiColumnFooter.Column
              title="Legal"
              links={[
                { label: "Privacy", href: "/privacy" },
                { label: "Terms", href: "/terms" },
                { label: "Refunds", href: "/return-policy" },
                { label: "Data request", href: "/data-request" },
                { label: "Legal notice", href: "/impressum" },
              ]}
            />
            <MultiColumnFooter.Column
              title="Follow"
              links={[
                { label: "GitHub", href: GITHUB_URL, external: true },
                { label: "YouTube", href: YOUTUBE_URL, external: true },
                { label: "Instagram", href: INSTAGRAM_URL, external: true },
                { label: "X", href: X_URL, external: true },
              ]}
            />
          </MultiColumnFooter>
        </ThemeProvider>

        {/* <PlausibleAnalytics domain="your-app-domain.com" /> */}
        {/* <TelemetryDeckAnalytics appID="your-telemetrydeck-app-id" clientUser="anonymous" /> */}
        {/* <VercelAnalytics /> */}
      </body>
    </html>
  );
}
