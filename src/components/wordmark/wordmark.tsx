/* eslint-disable @next/next/no-img-element */

interface WordmarkProps {
  className?: string;
  /** Leave empty where the name already stands beside it. */
  alt?: string;
}

/*
  The colourful Saver lettering. Its own colours hold on white and on black, so
  it is the same picture in either theme and part of the static HTML.
*/
export function Wordmark({ className, alt = "Saver" }: WordmarkProps) {
  return (
    <img
      className={className}
      src="/app_view/saver_wordmark.svg"
      alt={alt}
      width={954}
      height={286}
    />
  );
}
