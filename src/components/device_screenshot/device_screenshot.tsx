import { preload } from "react-dom";

import styles from "./device_screenshot.module.css";

/* Keep in step with OUTPUT_WIDTHS in scripts/generate_device_frames.mjs. */
const FRAME_WIDTHS = [360, 540, 810] as const;
const FRAME_DIRECTORY = "/assets/framed";

/* Intrinsic size of the bezel artwork every frame is cut from. */
const FRAME_WIDTH = 1350;
const FRAME_HEIGHT = 2760;

interface DeviceScreenshotProps {
  /** A frame written by `npm run generate-device-frames`, without width or extension. */
  name: string;
  alt: string;
  /** How wide the phone is drawn at each breakpoint, as for `<img sizes>`. */
  sizes: string;
  /** Set on the one phone that is on screen before any scrolling. */
  priority?: boolean;
  /** Leave the shadow out on a dark panel, where it cannot be seen. */
  shadow?: boolean;
}

function srcSetOf(name: string, format: "avif" | "webp") {
  return FRAME_WIDTHS.map(
    (width) => `${FRAME_DIRECTORY}/${name}_${width}w.${format} ${width}w`,
  ).join(", ");
}

/*
  A screenshot already drawn into its bezel, served as an ordinary image.

  `Hero.Image` composes the same picture in the browser on a canvas, so nothing
  shows until the scripts have run and three full-size files have loaded. This
  one is in the HTML, picks a file to match the screen, and the browser can
  fetch it before any script. It fills its parent the way `Hero.Image` does, so
  the two are interchangeable in a layout.
*/
export function DeviceScreenshot({
  name,
  alt,
  sizes,
  priority = false,
  shadow = true,
}: DeviceScreenshotProps) {
  const fallback = `${FRAME_DIRECTORY}/${name}_${FRAME_WIDTHS[1]}w`;

  /* React preloads an <img> by itself, but not one inside a <picture>. */
  if (priority) {
    preload(`${fallback}.avif`, {
      as: "image",
      type: "image/avif",
      imageSrcSet: srcSetOf(name, "avif"),
      imageSizes: sizes,
      fetchPriority: "high",
    });
  }

  return (
    <div
      className={`${styles.deviceScreenshot} ${shadow ? styles.shadow : ""}`}
    >
      <picture>
        <source
          type="image/avif"
          srcSet={srcSetOf(name, "avif")}
          sizes={sizes}
        />
        <img
          className={styles.image}
          src={`${fallback}.webp`}
          srcSet={srcSetOf(name, "webp")}
          sizes={sizes}
          alt={alt}
          width={FRAME_WIDTH}
          height={FRAME_HEIGHT}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? undefined : "async"}
          fetchPriority={priority ? "high" : undefined}
        />
      </picture>
    </div>
  );
}
