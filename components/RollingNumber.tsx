import type { CSSProperties } from "react";

/**
 * Odometer-style number, e.g. "1,000+". Each digit is a column that rolls up
 * from 0; digits further right spin more turns, like a real counter. Other
 * characters stay still. Starts when the surrounding <Reveal> scrolls into view.
 */
export default function RollingNumber({ value }: { value: string }) {
  let digits = 0;
  return (
    <>
      <span className="sr-only">{value}</span>
      <span className="roll-num" aria-hidden="true">
        {Array.from(value, (ch, i) => {
          if (!/\d/.test(ch)) return <span key={i}>{ch}</span>;
          const order = digits++;
          const steps = Number(ch) + 10 * order;
          return (
            <span
              className="roll"
              key={i}
              style={{ "--time": `${1.4 + order * 0.25}s` } as CSSProperties}
            >
              {/* reserves the final digit's width */}
              <span className="roll-size">{ch}</span>
              <span
                className="roll-col"
                style={{ "--start": `${(100 * steps) / (steps + 1)}%` } as CSSProperties}
              >
                {Array.from({ length: steps + 1 }, (_, n) => (
                  <span key={n}>{n % 10}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </>
  );
}
