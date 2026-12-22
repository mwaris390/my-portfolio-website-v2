import { Fragment, type CSSProperties } from "react";

const START = 350; // ms before the first letter
const STEP = 60; // ms per letter

/**
 * Types its text out once, in pure CSS. Every letter is laid out from the first
 * paint, so nothing shifts and the full text is in the HTML. The parent element
 * should carry the plain text as its aria-label.
 */
export default function TypedText({ parts }: { parts: { text: string; className?: string }[] }) {
  const total = parts.reduce((n, p) => n + p.text.length, 0);
  let i = 0;
  return (
    <span aria-hidden="true">
      {parts.map((part, p) => {
        const letters = Array.from(part.text, (ch) => {
          const n = i++;
          return (
            <span
              key={n}
              className={`type-ch${n === total - 1 ? " last" : ""}`}
              style={{ "--at": `${START + n * STEP}ms`, "--step": `${STEP}ms` } as CSSProperties}
            >
              {ch}
            </span>
          );
        });
        return part.className ? (
          <span key={p} className={part.className}>{letters}</span>
        ) : (
          <Fragment key={p}>{letters}</Fragment>
        );
      })}
    </span>
  );
}
