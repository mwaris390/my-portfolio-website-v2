"use client";

import { useState } from "react";
import { ABOUT } from "@/lib/data";

/** Industry pills; hovering, tapping or focusing one shows what was built for it. */
export default function Industries() {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <div className="ind-pills">
        {ABOUT.industries.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            onFocus={() => setSelected(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(i)}
          >
            {item.name}
          </button>
        ))}
      </div>
      {/* all texts share one grid cell, so the card never changes height */}
      <div className="ind-details" aria-live="polite">
        {ABOUT.industries.map((item, i) => (
          <p key={item.name} className={selected === i ? "on" : ""} aria-hidden={selected !== i}>
            {item.built}
          </p>
        ))}
      </div>
    </>
  );
}
