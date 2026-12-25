import Link from "next/link";
import { SERVICES } from "@/lib/data";
import { ArrowRight } from "./Icons";
import Reveal from "./Reveal";

/** What clients can hire me for, each with a project that proves it. */
export default function Services() {
  return (
    <section id="services" className="section section-fit services">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">
            <span className="dot" /> Services
          </span>
          <h2>What I can help with.</h2>
          <p>Web and mobile app development, for a full product or one part of it.</p>
        </Reveal>
        <ul className="sv-grid">
          {SERVICES.map((s) => (
            <Reveal as="li" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Link href={`/projects/${s.project}`}>
                {s.link} <ArrowRight />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
