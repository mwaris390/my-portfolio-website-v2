"use client";

import { getIcon } from "@/lib/icons";

/** Brand logo (chip variant): brand colour by default, black on a selected tile via CSS. */
export function TechIcon({ slug }: { slug?: string }) {
  const icon = getIcon(slug);
  if (!icon) return null;
  return (
    <svg
      className="chip-ico"
      viewBox="0 0 24 24"
      fill={`#${icon.hex}`}
      style={{ color: `#${icon.hex}` }}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

/** Brand logo (marquee variant) — rendered white. */
export function MarqueeIcon({ slug }: { slug?: string }) {
  const icon = getIcon(slug);
  if (!icon) return null;
  return (
    <svg className="mq-ico" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
