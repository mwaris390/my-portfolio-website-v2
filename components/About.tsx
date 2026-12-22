"use client";

import Image from "next/image";
import Industries from "./Industries";
import Reveal from "./Reveal";
import RollingNumber from "./RollingNumber";
import { ABOUT } from "@/lib/data";

export default function About({ years }: { years: number }) {
  const { projects, clients, education } = ABOUT;
  return (
    <section id="about" className="section about bg-bg">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">
            <span className="dot" /> About
          </span>
          <h2>Building software that moves real businesses.</h2>
        </Reveal>

        <div className="bento">
          <Reveal className="bento-card bento-photo">
            <Image
              src="/me.webp"
              alt="Muhammad Waris"
              width={720}
              height={909}
              sizes="(max-width: 560px) 90vw, (max-width: 920px) 45vw, 380px"
            />
          </Reveal>

          <Reveal delay={1} className="bento-card bento-intro">
            <p>{ABOUT.intro(years)}</p>
          </Reveal>

          <Reveal delay={2} className="bento-card bento-projects">
            <h3>{projects.title}</h3>
            <b className="bento-big">
              <RollingNumber value={projects.value} />
            </b>
            <span className="bento-note">{projects.note}</span>
          </Reveal>

          <Reveal delay={3} className="bento-card bento-clients">
            <h3>{clients.title}</h3>
            <b className="bento-big">{clients.value}</b>
            <span className="bento-note">{clients.note}</span>
          </Reveal>

          <Reveal delay={1} className="bento-card bento-edu">
            <h3>{education.title}</h3>
            <b className="bento-big">{education.value}</b>
            <span className="bento-note">{education.note}</span>
          </Reveal>

          <Reveal delay={2} className="bento-card bento-ind">
            <h3>Industries I&apos;ve built for</h3>
            <Industries />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
