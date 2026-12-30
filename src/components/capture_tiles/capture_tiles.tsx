import styles from "./capture_tiles.module.css";

/*
  The four places people already are when they find something. The pictures live
  in /public/assets/capture. The share sheet is cut from a screenshot; the other
  three are drawn, with the menu entries the extension and the bot really have.
  To swap one for a screenshot, replace both files (AVIF and WebP) and the
  size here.
*/
const TILES = [
  {
    title: "Any phone app",
    description: "Tap Share, then Saver.",
    image: "share_sheet",
    width: 640,
    height: 640,
    alt: "An iPhone share sheet offering Saver for a Hakone travel article",
  },
  {
    title: "Safari and Chrome",
    description: "Right-click a link.",
    image: "browser",
    width: 840,
    height: 598,
    alt: "A link’s menu in the browser with the entry “Save link as bookmark”",
  },
  {
    title: "Discord",
    description: "Turn a message into a task.",
    image: "discord",
    width: 840,
    height: 581,
    alt: "A Discord message’s menu with the entry “Save as todo”",
  },
  {
    title: "reMarkable",
    description: "Your lists on the tablet.",
    image: "remarkable",
    width: 840,
    height: 715,
    alt: "A Saver task list on a reMarkable paper tablet",
  },
] as const;

export function CaptureTiles() {
  return (
    <ul className={styles.tiles} role="list">
      {TILES.map((tile) => (
        <li key={tile.title} className={styles.tile}>
          <div className={`${styles.picture} ${styles[tile.image]}`}>
            <picture>
              <source
                type="image/avif"
                srcSet={`/assets/capture/${tile.image}.avif`}
              />
              <img
                src={`/assets/capture/${tile.image}.webp`}
                alt={tile.alt}
                width={tile.width}
                height={tile.height}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
          <h3>{tile.title}</h3>
          <p>{tile.description}</p>
        </li>
      ))}
    </ul>
  );
}
