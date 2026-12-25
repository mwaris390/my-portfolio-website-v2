import Reveal from "./Reveal";
import { EXPERIENCE } from "@/lib/data";
import { durationSince } from "@/lib/experience";

export default function Experience() {
  return (
    <section id="experience" className="section section-fit bg-bg">
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow"><span className="dot" /> Experience</span>
          <h2>Work experience.</h2>
        </Reveal>

        <ol className="tl">
          {EXPERIENCE.map((item) => (
            <Reveal as="li" key={item.role} className={`tl-item${item.since ? " current" : ""}`}>
              <div className="tl-when">
                <b>{item.when}</b>
                <span>{item.since ? durationSince(item.since) : item.length}</span>
              </div>
              <div className="tl-body">
                <h3>{item.role}</h3>
                <p className="tl-org">{item.org}</p>
                {item.desc && <p className="tl-desc">{item.desc}</p>}
                {item.work && (
                  <ul className="tl-work">
                    {item.work.map((w) => (
                      <li key={w.name}>
                        <b>{w.name}</b>
                        <span className="tl-part">{w.part}</span>
                        <span className="tl-result">
                          {w.value && <b>{w.value}</b>} {w.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
                {item.also && <p className="tl-also">{item.also}</p>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
