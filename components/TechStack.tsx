"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Reveal from "./Reveal";
import { TECH_ALSO, TECH_TABS, type Tech } from "@/lib/data";
import { TechIcon } from "./TechIcon";

/** One tab: tool tiles, and a panel showing where the selected tool was used. */
function Explorer({ items }: { items: Tech[] }) {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <div className="tech-tiles">
        {items.map((item, i) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            onFocus={() => setSelected(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(i)}
          >
            <TechIcon slug={item.slug} />
            {item.name}
          </button>
        ))}
      </div>
      {/* all details share one grid cell, so the panel never changes height */}
      <div className="tech-details" aria-live="polite">
        {items.map((item, i) => (
          <div key={item.name} className={selected === i ? "on" : ""} aria-hidden={selected !== i}>
            <h3>{item.name}</h3>
            <p className="tech-count">
              {item.count ? `${item.count} project${item.count > 1 ? "s" : ""}` : "Every day"}
            </p>
            <p className="tech-how">{item.how}</p>
            <ul className="hint-chips">
              {item.examples.map((name) => (
                <li key={name}>{name}</li>
              ))}
              {item.count && item.count > item.examples.length ? (
                <li className="more">+{item.count - item.examples.length} more</li>
              ) : null}
            </ul>
          </div>
        ))}
      </div>
    </>
  );
}

export default function TechStack() {
  const [tab, setTab] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    setTab(i);
    /* on phones, centre the tab by moving only the strip (scrollIntoView would move the page) */
    const button = tabs.current[i];
    const strip = button?.parentElement;
    if (!button || !strip) return;
    const a = button.getBoundingClientRect();
    const b = strip.getBoundingClientRect();
    strip.scrollBy({ left: a.left + a.width / 2 - (b.left + b.width / 2), behavior: "smooth" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    const last = TECH_TABS.length - 1;
    const next = {
      ArrowRight: tab === last ? 0 : tab + 1,
      ArrowLeft: tab === 0 ? last : tab - 1,
      Home: 0,
      End: last,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <section id="tech" className="section section-fit tech" style={{ background: "var(--bg-pure)" }}>
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow"><span className="dot" /> Tech Stack</span>
          <h2>Angular, React and Node.js tech stack.</h2>
          <p>Pick a tool to see where I&apos;ve used it.</p>
        </Reveal>

        <Reveal>
          <div className="tech-tabs" role="tablist" aria-label="Tech stack areas" onKeyDown={onKeyDown}>
            {TECH_TABS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tech-tab-${t.id}`}
                aria-controls={`tech-panel-${t.id}`}
                aria-selected={tab === i}
                tabIndex={tab === i ? 0 : -1}
                onClick={() => select(i)}
              >
                {t.title}
              </button>
            ))}
          </div>
          {/* panels are stacked too, so switching tabs doesn't move the page */}
          <div className="tech-panels">
            {TECH_TABS.map((t, i) => (
              <div
                key={t.id}
                role="tabpanel"
                id={`tech-panel-${t.id}`}
                aria-labelledby={`tech-tab-${t.id}`}
                className={`tech-panel${tab === i ? " on" : ""}`}
              >
                <p className="tech-blurb">{t.blurb}</p>
                <Explorer items={t.items} />
              </div>
            ))}
          </div>
          <div className="tech-also">
            <h3>Also used</h3>
            <ul>
              {TECH_ALSO.map((item) => (
                <li key={item.name}>
                  <TechIcon slug={item.slug} />
                  {item.name}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
