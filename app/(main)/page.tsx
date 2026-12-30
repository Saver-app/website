import { BookmarkRow, HabitCard, TaskRow } from "@/components/app_items/app_items";
import { CaptureTiles } from "@/components/capture_tiles/capture_tiles";
import { ConfettiHero } from "@/components/confetti_hero/confetti_hero";
import { DeviceScreenshot } from "@/components/device_screenshot/device_screenshot";
import { DownloadActionButton } from "@/components/download_action_button/download_action_button";
import { Icon } from "@/components/icon/icon";
import { JsonLd } from "@/components/json_ld/json_ld";
import { PlanPicker, type Plan } from "@/components/plan_picker/plan_picker";
import { PlatformActionButton } from "@/components/platform_action_button/platform_action_button";
import { Section } from "@/components/section/section";
import { SpaceBoard } from "@/components/space_board/space_board";
import {
  DISCORD_INVITE_URL,
  PATREON_URL,
  REDDIT_URL,
  WEB_APP_URL,
} from "@/constants";
import { DEVICES } from "@/lib/devices";
import { HOME_STRUCTURED_DATA } from "@/lib/structured_data";
import styles from "./page.module.css";

import DiscordLogo from "@/public/app_view/discord_logo.svg";
import RedditLogo from "@/public/app_view/reddit_logo.svg";

/*
  Frames in /public/assets/framed: each screenshot already drawn into its
  bezel, at a few widths. They are generated from the files of the same name in
  /public/assets. A build refreshes them when a screenshot changes; while
  developing, run `npm run generate-device-frames` after replacing one.
*/
const SCREENSHOTS = {
  shoppingList: "saver_list_dark",
} as const;

/*
  How wide each phone is drawn, so the browser can pick the smallest frame that
  is still sharp. The breakpoints are the ones the phone slots use in
  page.module.css and confetti_hero.module.css.
*/
const PHONE_SIZES = {
  hero: "(min-width: 1041px) 318px, (min-width: 821px) 280px, 236px",
  closing: "(min-width: 768px) 330px, 270px",
} as const;

interface CommunityLink {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
}

/* Same three places the footer lists, surfaced where people will see them. */
const communityLinks: readonly CommunityLink[] = [
  {
    title: "Discord",
    description: "Get help and ask questions",
    href: DISCORD_INVITE_URL,
    icon: <DiscordLogo width={27} height={27} />,
  },
  {
    title: "Reddit",
    description: "Tips and ideas from others",
    href: REDDIT_URL,
    icon: <RedditLogo width={27} height={27} />,
  },
  {
    title: "Patreon",
    description: "Back the project",
    href: PATREON_URL,
    icon: <Icon name="favorite" size={27} filled={false} />,
  },
];

const PLANS: readonly Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "€0",
    limits: { spaces: 2, tasks: 75, bookmarks: 25, habits: 3, people: 2 },
    action: "Start Free",
    href: "/download",
  },
  {
    id: "plus",
    name: "Plus",
    price: "€3.99",
    pricePerYear: "€39.99",
    limits: { spaces: 6, tasks: 750, bookmarks: 300, habits: 15, people: 5 },
    action: "Start Plus",
    href: WEB_APP_URL,
    popular: true,
  },
  {
    id: "pro",
    name: "Pro",
    price: "€5.99",
    pricePerYear: "€59.99",
    limits: { spaces: 20, tasks: 3000, bookmarks: 1500, habits: 50, people: 10 },
    extra: "Custom Discord bot",
    action: "Start Pro",
    href: WEB_APP_URL,
  },
];

/* What does not depend on the plan, said once instead of in all three. */
const IN_EVERY_PLAN = ["Unlimited offline use", "Sync on every device"] as const;

export default function Page() {
  return (
    <>
      <JsonLd data={HOME_STRUCTURED_DATA} />

      <ConfettiHero
        title={
          /*
            Two sentences on one line reads as a run-on once the title wraps,
            so each is its own block and the breaks land on the full stop
            instead of orphaning "All" onto the line above.
          */
          <>
            <span className={styles.heroTitleSentence}>
              Bookmarks, tasks, and habits.
            </span>{" "}
            <span
              className={`${styles.heroTitleSentence} ${styles.heroTitleAccent}`}
            >
              All in one space.
            </span>
          </>
        }
        subtitle="Free offline. No account required."
        action={
          <div className={styles.heroActions}>
            <PlatformActionButton size="medium" />
            <span className={styles.desktopOnlyAction}>
              <DownloadActionButton
                href={WEB_APP_URL}
                label="Open web app"
                size="medium"
                showAppleLogo={false}
                variant="secondary"
              />
            </span>
            <span className={styles.mobileOnlyAction}>
              <DownloadActionButton
                href="#platforms"
                label="See all Saver platforms"
                size="medium"
                showAppleLogo={false}
                variant="secondary"
                openInNewTab={false}
              />
            </span>
          </div>
        }
        phone={
          <DeviceScreenshot
            name={SCREENSHOTS.shoppingList}
            alt="A shopping list in Saver"
            sizes={PHONE_SIZES.hero}
            shadow={false}
            priority
          />
        }
        task={<TaskRow task={{ title: "Buy the Japan Rail Pass" }} />}
        bookmark={
          <BookmarkRow
            bookmark={{ title: "Kyoto in autumn", site: "en.wikipedia.org" }}
          />
        }
        habit={
          <HabitCard
            habit={{
              title: "Learn 10 words",
              streak: 9,
              goal: 5,
              week: [true, true, true, null, null, null, null],
            }}
          />
        }
      />

      <Section paddingTop={88} navigationAnchor="spaces">
        <header className={`${styles.captureHeader} ${styles.spacesHeader}`}>
          <h2>One space for the whole plan</h2>
          {/* The words people search by, which the title and the tabs leave out. */}
          <p>Your to-do list, bookmark manager, and habit tracker.</p>
        </header>
        <SpaceBoard />
      </Section>

      <Section paddingTop={88} navigationAnchor="capture">
        <header className={styles.captureHeader}>
          <h2>Save it from wherever you find it</h2>
          <p>You never have to open Saver to save something.</p>
        </header>
        <CaptureTiles />
      </Section>

      <Section paddingTop={88} navigationAnchor="platforms">
        <header className={styles.devicesHeader}>
          <h2>Saver across your devices</h2>
        </header>
        <ul className={styles.devices} role="list">
          {DEVICES.map((device) => (
            <li key={device.label}>
              <a
                href={device.href}
                target={device.external ? "_blank" : undefined}
                rel={device.external ? "noreferrer" : undefined}
              >
                <span className={styles.deviceIcon} aria-hidden="true">
                  <Icon name={device.icon} size={29} />
                </span>
                {device.label}
                <span className={styles.visuallyHidden}>
                  {" "}
                  {device.destination}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section paddingTop={88} navigationAnchor="pricing">
        <header className={`${styles.editorialHeader} ${styles.pricingHeader}`}>
          <h2>Sync for free. Upgrade for more space.</h2>
        </header>

        <PlanPicker plans={PLANS} />

        <div className={styles.pricingFooter}>
          <div className={styles.everyPlan}>
            <h3>In every plan</h3>
            <ul role="list">
              {IN_EVERY_PLAN.map((feature) => (
                <li key={feature}>
                  <Icon name="check" size={18} />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <p className={styles.billingNote}>
            Paid plans renew until cancelled. Final price at checkout.{" "}
            <a href="/terms">Subscription terms</a>
          </p>
        </div>
      </Section>

      <div className={`${styles.band} ${styles.closingBand}`}>
        <div className={styles.closingPanel}>
          <div className={styles.closingCopy}>
            <h2>Start with the thing you keep forgetting</h2>
            {/*
              The same three destinations as the hero's buttons, each under its
              own words: a link checker counts a text used twice on a page as a
              duplicate, even when both links lead to the same place.
            */}
            <div className={styles.closingActions}>
              <PlatformActionButton size="medium" label="Start using Saver" />
              <span className={styles.desktopOnlyAction}>
                <DownloadActionButton
                  href={WEB_APP_URL}
                  label="Try the web app"
                  size="medium"
                  showAppleLogo={false}
                  variant="secondary"
                />
              </span>
              <span className={styles.mobileOnlyAction}>
                <DownloadActionButton
                  href="#platforms"
                  label="Choose your platform"
                  size="medium"
                  showAppleLogo={false}
                  variant="secondary"
                  openInNewTab={false}
                />
              </span>
            </div>
          </div>
          <div className={styles.closingPhone}>
            <DeviceScreenshot
              name={SCREENSHOTS.shoppingList}
              alt="A shopping list in Saver’s dark mode"
              sizes={PHONE_SIZES.closing}
              shadow={false}
            />
          </div>
        </div>
      </div>

      <ul
        className={`${styles.band} ${styles.community}`}
        id="community"
        role="list"
      >
        {communityLinks.map((link) => (
          <li key={link.title}>
            <a href={link.href} target="_blank" rel="noreferrer">
              <span className={styles.communityIcon} aria-hidden="true">
                {link.icon}
              </span>
              <span>
                <span className={styles.communityTitle}>{link.title}</span>{" "}
                <span className={styles.communityDescription}>
                  {link.description}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
