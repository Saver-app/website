#!/usr/bin/env node

/*
  Fetches the icons of the site from Google Fonts once and keeps them in
  src/fonts, so a visitor gets them from this site and the first paint does not
  wait for two more hosts. Holds only the icons in MATERIAL_SYMBOLS, at the one
  weight and size they are drawn in, filled and as an outline.

  Run it after changing MATERIAL_SYMBOLS in src/constants.ts, and commit the
  font.

  Usage:
    npm run generate-icon-font
*/

import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const CONSTANTS_PATH = path.join(ROOT, "src", "constants.ts");
const OUTPUT_PATH = path.join(
  ROOT,
  "src",
  "fonts",
  "material_symbols_rounded.woff2",
);

/* Google Fonts answers with WOFF2 only to a browser that can read it. */
const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";

function readIconNames(source) {
  const match = /export const MATERIAL_SYMBOLS = \[([^\]]*)\]/.exec(source);
  const names = [...(match?.[1] ?? "").matchAll(/"([a-z0-9_]+)"/g)].map(
    (entry) => entry[1],
  );

  if (names.length === 0) {
    console.error("No icons found in MATERIAL_SYMBOLS in src/constants.ts.");
    process.exit(1);
  }

  return [...new Set(names)].sort();
}

async function request(url) {
  const response = await fetch(url, { headers: { "User-Agent": USER_AGENT } });

  if (!response.ok) {
    throw new Error(`${response.status} from ${new URL(url).host}`);
  }

  return response;
}

async function main() {
  const icons = readIconNames(await readFile(CONSTANTS_PATH, "utf8"));
  const styleSheet = await request(
    `https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@30,600,0..1,0&icon_names=${icons.join(",")}`,
  ).then((response) => response.text());
  const url = /url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/.exec(
    styleSheet,
  )?.[1];

  if (url === undefined) {
    throw new Error("Google Fonts sent no font.");
  }

  const font = Buffer.from(
    await request(url).then((response) => response.arrayBuffer()),
  );

  if (font.toString("latin1", 0, 4) !== "wOF2") {
    throw new Error("What Google Fonts sent is not WOFF2.");
  }

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, font);
  console.log(
    `${path.relative(ROOT, OUTPUT_PATH)}  ${icons.length} icons  ${(font.length / 1024).toFixed(1)} kB`,
  );
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
