import {
  APP_STORE_URL,
  CHROME_EXTENSION_URL,
  PLAY_STORE_URL,
  SAFARI_EXTENSION_APP_STORE_URL,
  WEB_APP_URL,
} from "@/constants";
import type { MATERIAL_SYMBOLS } from "@/constants";
import { TOPICS } from "@/lib/topics";

export interface Device {
  label: string;
  /*
    What the link opens, said after the name for screen readers and crawlers.
    The names alone also stand in the footer, and no two links on the home page
    may share a text.
  */
  destination: string;
  href: string;
  external?: boolean;
  icon: (typeof MATERIAL_SYMBOLS)[number];
}

/* Everywhere Saver runs, for the navbar and the row on the home page. */
export const DEVICES: readonly Device[] = [
  {
    label: "iPhone and iPad",
    destination: "on the App Store",
    href: APP_STORE_URL,
    external: true,
    icon: "phone_iphone",
  },
  {
    label: "Android",
    destination: "on Google Play",
    href: PLAY_STORE_URL,
    external: true,
    icon: "android",
  },
  {
    label: "Web app",
    destination: "in any browser",
    href: WEB_APP_URL,
    external: true,
    icon: "language",
  },
  {
    label: "Safari",
    destination: "extension on the Mac App Store",
    href: SAFARI_EXTENSION_APP_STORE_URL,
    external: true,
    icon: "explore",
  },
  {
    label: "Chrome",
    destination: "extension in the Chrome Web Store",
    href: CHROME_EXTENSION_URL,
    external: true,
    icon: "extension",
  },
  {
    /*
      A generic symbol rather than Discord's mark: the tile tints its glyph
      yellow, and their logo is only to be shown in their own colours. The same
      goes for the iPhone above.
    */
    label: "Discord",
    destination: "bot for your server",
    href: TOPICS.discordBot.path,
    icon: "smart_toy",
  },
  {
    label: "reMarkable",
    destination: "tablet app",
    href: TOPICS.remarkable.path,
    icon: "tablet_mac",
  },
];
