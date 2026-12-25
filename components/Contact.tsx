"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CONTACT, HERO, RESUME } from "@/lib/data";
import { notifyIsland } from "@/lib/island";
import { ArrowUpRight, Check, Copy, Download, FileText, GitHub, LinkedIn, Upwork } from "./Icons";
import Reveal from "./Reveal";
import Starfield from "./Starfield";

const PROFILES = [
  { name: "LinkedIn", note: "Let's connect", href: CONTACT.linkedin, Icon: LinkedIn },
  { name: "GitHub", note: "See my code", href: CONTACT.github, Icon: GitHub },
  { name: "Upwork", note: "Hire me", href: CONTACT.upWork, Icon: Upwork },
];

function CopyEmail() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2600);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      notifyIsland("Email copied");
    } catch {
      notifyIsland("Couldn't copy the email", "err");
    }
  };

  return (
    <button type="button" className="ct-copy" onClick={copy} aria-label="Copy email address">
      {copied ? <Check /> : <Copy />}
      <span>{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}

/** Contact details and site footer in one closing screen, used on every page. */
export default function Contact() {
  return (
    <section id="contact" className="contact">
      <Starfield dense />
      <div className="wrap">
        <div className="ct-split">
          <div className="ct-main">
            <Reveal className="ct-who">
              <a href="/#home" className="ct-logo" aria-label="Muhammad Waris, home">
                <Image src="/memoji.png" alt="" width={64} height={64} />
              </a>
              <span className="hero-status">
                <span className="pulse" />
                <b>{HERO.status}</b>
                <span className="detail">{HERO.statusDetail}</span>
              </span>
            </Reveal>
            <Reveal as="h2" delay={1}>
              {CONTACT.title}
            </Reveal>
            <Reveal as="p" delay={1} className="ct-text">
              {CONTACT.text}
            </Reveal>
            <Reveal delay={2} className="ct-email">
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <CopyEmail />
            </Reveal>
          </div>
          <Reveal delay={2} className="ct-tiles">
            {PROFILES.map(({ name, note, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noopener">
                <Icon />
                <ArrowUpRight />
                <b>{name}</b>
                <span>{note}</span>
              </a>
            ))}
            <a href={RESUME} download onClick={() => notifyIsland("Resume downloading")}>
              <FileText />
              <Download />
              <b>Resume</b>
              <span>Download PDF</span>
            </a>
          </Reveal>
        </div>

        <footer>
          <div className="ct-giant" aria-hidden="true">
            <span>Muhammad Waris</span>
          </div>
          <div className="ct-end">
            <span>© {new Date().getFullYear()} Muhammad Waris</span>
            <span>{CONTACT.location}</span>
          </div>
        </footer>
      </div>
    </section>
  );
}
