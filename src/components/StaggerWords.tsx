import type { CSSProperties } from "react";

/**
 * Fades a line of text in word by word (see `.stagger-in` in globals.css). Screen readers get
 * the plain text; the animated words are hidden from them so they aren't read one by one.
 * `base` is when the first word starts and `step` the gap between words.
 */
export default function StaggerWords({
  text,
  base = "0.12s",
  step = "0.03s",
}: {
  text: string;
  base?: string;
  step?: string;
}) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden style={{ "--base": base, "--step": step } as CSSProperties}>
        {text.split(" ").map((word, i) => (
          // A normal space between the words (not inside them) so lines wrap as plain text would.
          <span key={i}>
            {i > 0 && " "}
            <span className="stagger-in inline-block [--rise:8px]" style={{ "--i": i } as CSSProperties}>
              {word}
            </span>
          </span>
        ))}
      </span>
    </>
  );
}
