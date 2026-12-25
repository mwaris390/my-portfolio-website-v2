"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type CSSProperties, type MouseEvent } from "react";
import Reveal from "./Reveal";
import Device from "./Device";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { CONTACT } from "@/lib/data";
import type { ProjectCard } from "@/lib/projects";
import { morphTo } from "@/lib/transition";

const PER_ROW = 3;
const GROUPS = [
  { id: "company", title: "Company work" },
  { id: "freelance", title: "Freelance work" },
] as const;

const toRows = (items: ProjectCard[]) =>
  Array.from({ length: Math.ceil(items.length / PER_ROW) }, (_, r) =>
    items.slice(r * PER_ROW, (r + 1) * PER_ROW),
  );

/** One row of the grid. One card is always wide: the pointed one, or `rest`. */
function Row({ items, rest }: { items: ProjectCard[]; rest: number }) {
  const router = useRouter();
  const [pointed, setPointed] = useState<number | null>(null);

  const open = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // new tab or window
    e.preventDefault();
    morphTo(e.currentTarget, () => router.push(href));
  };

  return (
    <Reveal className="pj-row" onPointerLeave={() => setPointed(null)}>
      {items.map((p, i) => {
        const href = `/projects/${p.slug}`;
        return (
          <Link
            key={p.slug}
            href={href}
            className={`pj-card pj-${p.shots.length ? p.device : "result"}${(pointed ?? rest) === i ? " wide" : ""}`}
            style={{ "--tint": p.tint, "--tone": p.tone } as CSSProperties}
            onClick={(e) => open(e, href)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setPointed(i)}
            onFocus={() => setPointed(i)}
            onBlur={() => setPointed(null)}
          >
            <div className="pj-info">
              <h4>{p.name}</h4>
              <span className="pj-type">{p.type}</span>
              <div className="pj-more">
                <p>{p.line}</p>
                <span className="pj-tools">{p.tools.slice(0, 3).join(" · ")}</span>
                <span className="pj-open">
                  Open case study <ArrowRight />
                </span>
              </div>
            </div>
            {p.shots.length > 0 ? (
              p.shots
                .slice(0, p.device === "phone" ? 2 : 1)
                .map((s, n) => (
                  <Device key={s.src} kind={p.device} shot={s.src} alt="" className={`pj-device${n ? " pj-second" : ""}`} />
                ))
            ) : (
              <p className="pj-stat">
                <b>{p.highlight.value}</b> {p.highlight.label}
              </p>
            )}
          </Link>
        );
      })}
    </Reveal>
  );
}

export default function Projects({ projects }: { projects: ProjectCard[] }) {
  return (
    <section
      id="projects"
      className="section section-fit projects"
      style={{ background: "var(--bg-pure)" }}
    >
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">
            <span className="dot" /> Projects
          </span>
          <h2>Full stack projects.</h2>
          <p>Web and mobile products built with Angular, React and Node.js. Open one to see the full story.</p>
        </Reveal>
        {GROUPS.map((g) => (
          <div className="pj-group" key={g.id}>
            <h3>{g.title}</h3>
            <div className="pj-grid">
              {toRows(projects.filter((p) => p.group === g.id)).map((items, r) => (
                <Row key={r} items={items} rest={r % 2 ? items.length - 1 : 0} />
              ))}
            </div>
          </div>
        ))}
        <Reveal className="pj-github">
          <a href={CONTACT.github} target="_blank" rel="noopener">
            More on GitHub <ArrowUpRight />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
