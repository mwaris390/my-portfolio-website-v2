"use client";

import Reveal from "./Reveal";
import Marquee from "./Marquee";
import RollingNumber from "./RollingNumber";
import TypedText from "./TypedText";
import { HERO, RESUME } from "@/lib/data";
import { notifyIsland } from "@/lib/island";
import { ArrowRight, Download } from "./Icons";
import Starfield from "./Starfield";


export default function Hero({ years }: { years: number }) {
  return (
    <section id="home" className="section hero hero-centered">
      <Starfield dense className="hero-bg" />
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <Reveal className="hero-status">
              <span className="pulse" />
              <b>{HERO.status}</b>
              <span className="detail">{HERO.statusDetail}</span>
            </Reveal>
            <h1 aria-label={`${HERO.name}. ${HERO.headline.map((p) => p.text).join("")}`}>
              <span className="hero-name">{HERO.name}</span>
              <TypedText parts={HERO.headline} />
            </h1>
            <Reveal as="p" delay={2} className="lead">{HERO.lead(years)}</Reveal>
            <Reveal delay={3} className="hero-cta">
              <a href="#projects" className="btn btn-accent">
                View Projects
                <ArrowRight />
              </a>
              <a
                href={RESUME}
                download
                className="btn btn-tint"
                onClick={() => notifyIsland("Resume downloading")}
              >
                Resume
                <Download />
              </a>
            </Reveal>
            <Reveal delay={3} className="hero-meta">
              {HERO.stats(years).map((s) => (
                <div className="stat" key={s.label}>
                  <b><RollingNumber value={s.value} /></b>
                  <span>{s.label}</span>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <Reveal>
          <Marquee />
        </Reveal>
      </div>
    </section>
  );
}
