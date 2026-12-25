import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties, ReactNode } from "react";
import ClientInit from "@/components/ClientInit";
import Contact from "@/components/Contact";
import Device from "@/components/Device";
import { ArrowRight, ArrowUpRight } from "@/components/Icons";
import Nav from "@/components/Nav";
import PageArrived from "@/components/PageArrived";
import Reveal from "@/components/Reveal";
import { PROJECTS, type Project } from "@/lib/projects";

const SITE_URL = "https://waris.dev";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) return {};
  const url = `/projects/${slug}`;
  const { title, description } = p.seo;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description, siteName: "Muhammad Waris" },
    twitter: { card: "summary_large_image", title, description },
  };
}

/* Tells search engines who made the project and where the page sits on the site. */
const structuredData = (p: Project) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      name: p.name,
      headline: p.seo.title,
      description: p.seo.description,
      url: `${SITE_URL}/projects/${p.slug}`,
      ...(p.shots.length ? { image: p.shots.map((s) => SITE_URL + s.src) } : {}),
      ...(p.tools.length ? { keywords: p.tools.join(", ") } : {}),
      creator: { "@type": "Person", "@id": `${SITE_URL}/#person`, name: "Muhammad Waris", url: SITE_URL },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: p.name, item: `${SITE_URL}/projects/${p.slug}` },
      ],
    },
  ],
});

function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal as="section" className="cs-chapter">
      <h2>{title}</h2>
      <div>{children}</div>
    </Reveal>
  );
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const colours = (x: typeof p) => ({ "--tint": x.tint, "--tone": x.tone }) as CSSProperties;
  const related = p.related.flatMap((r) => PROJECTS.find((x) => x.slug === r) ?? []);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(p)) }}
      />
      <ClientInit />
      <PageArrived />
      <Nav project={p.name} />
      <main className="cs" style={colours(p)}>
        <header className={`cs-hero cs-hero-${p.shots.length ? p.device : "result"}`}>
          <div className="wrap">
            <div className="cs-intro">
              <Link href="/#projects" className="cs-back">
                <ArrowRight /> Back to projects
              </Link>
              <span className="cs-type">{p.type}</span>
              <h1>{p.name}</h1>
              <p>{p.line}</p>
              {p.shots.length > 0 && (
                <p className="cs-key">
                  <b>{p.highlight.value}</b> {p.highlight.label}
                </p>
              )}
              {p.live && (
                <div className="cs-links">
                  <a href={p.live} target="_blank" rel="noopener" className="btn btn-dark">
                    Live demo <ArrowUpRight />
                  </a>
                </div>
              )}
            </div>
            {p.shots.length > 0 ? (
              <div className="cs-devices">
                <Device kind={p.device} shot={p.shots[0].src} alt={p.shots[0].alt} />
                {p.device === "phone" && p.shots[1] && (
                  <Device kind="phone" shot={p.shots[1].src} alt={p.shots[1].alt} />
                )}
              </div>
            ) : (
              <div className="cs-stat">
                <p>
                  <b>{p.highlight.value}</b> {p.highlight.label}
                </p>
                <small>Confidential client project</small>
              </div>
            )}
          </div>
        </header>

        <div className="wrap cs-body">
          <Reveal as="dl" className="cs-facts">
            <div>
              <dt>My role</dt>
              <dd>{p.role}</dd>
            </div>
            {p.tools.length > 0 && (
              <div>
                <dt>Built with</dt>
                <dd>{p.tools.join(", ")}</dd>
              </div>
            )}
          </Reveal>

          <Chapter title="The problem">
            <p>{p.story.problem}</p>
          </Chapter>
          <Chapter title="How it works">
            <ul>
              {p.story.uses.map((u) => (
                <li key={u}>{u}</li>
              ))}
            </ul>
          </Chapter>
          <Chapter title="What I built">
            <ul>
              {p.story.built.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </Chapter>

          {p.shots.length > 0 && (
            <Reveal as="section" className={`cs-screens cs-screens-${p.device}`} aria-label="Screens" tabIndex={0}>
              {p.shots.map((s) => (
                <Device key={s.src} kind={p.device} shot={s.src} alt={s.alt} />
              ))}
            </Reveal>
          )}

          <Chapter title="The result">
            <p>{p.story.result}</p>
          </Chapter>
          <Chapter title="Related projects">
            <ul className="cs-related">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/projects/${r.slug}`}>{r.name}</Link>
                  <span>{r.line}</span>
                </li>
              ))}
            </ul>
          </Chapter>
        </div>

        <Link href={`/projects/${next.slug}`} className="cs-next" style={colours(next)}>
          <span className="wrap">
            <span>Next project</span>
            <b>
              {next.name} <ArrowRight />
            </b>
          </span>
        </Link>
        <Contact />
      </main>
    </>
  );
}
