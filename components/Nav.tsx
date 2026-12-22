"use client";

import Image from "next/image";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CONTACT, HERO, NAV_LINKS, RESUME } from "@/lib/data";
import { notifyIsland, onIslandMessage, type IslandMessage } from "@/lib/island";
import { ArrowRight, ArrowUpRight, Check, Download, GitHub } from "./Icons";

/**
 * Dynamic-island navbar. One floating pill that morphs between views:
 *   msg      short live message (availability on load, resume, form result)
 *   full     desktop menu: at the top, on scroll up, hover, tap or focus
 *   compact  current section + page progress
 *   menu     phones/tablets: the island grows into a menu card
 * All views stay mounted and stacked; the pill animates to the active one's size.
 */
type View = "msg" | "full" | "compact" | "menu";
type Message = { text: string; kind: IslandMessage["kind"] | "live" };

const INTRO: Message = { text: HERO.status, kind: "live" };
const INTRO_MS = 1500;
const MESSAGE_MS = 2600;
const LABELS: Record<string, string> = {
  ...Object.fromEntries(NAV_LINKS.map((l) => [l.href.slice(1), l.label])),
  contact: "Contact",
};

// Effects don't run on the server; this avoids React's useLayoutEffect warning there.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function Nav() {
  const island = useRef<HTMLDivElement>(null);
  const views = useRef<Partial<Record<View, HTMLDivElement | null>>>({});
  const links = useRef<Record<string, HTMLAnchorElement | null>>({});
  const ring = useRef<SVGCircleElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const focusFull = useRef(false);

  const [message, setMessage] = useState<Message | null>(INTRO);
  const [lastMessage, setLastMessage] = useState<Message>(INTRO); // kept while fading out
  const [desktop, setDesktop] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const [scrollingUp, setScrollingUp] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false); // opened by tap or keyboard
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [pointed, setPointed] = useState<string | null>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [glider, setGlider] = useState({ x: 0, w: 0 });

  const engaged = hovered || pinned || menuOpen;
  let view: View;
  if (message && !(message.kind === "live" && engaged)) view = "msg";
  else if (desktop) view = atTop || scrollingUp || engaged ? "full" : "compact";
  else view = menuOpen ? "menu" : "compact";

  /* ---- live messages ---- */
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || window.scrollY > 80) setMessage((m) => (m === INTRO ? null : m));
    return onIslandMessage((m) => {
      setMenuOpen(false);
      setMessage(m);
      setLastMessage(m);
    });
  }, []);

  useEffect(() => {
    if (!message) return;
    const t = setTimeout(() => setMessage(null), message.kind === "live" ? INTRO_MS : MESSAGE_MS);
    return () => clearTimeout(t);
  }, [message]);

  /* ---- viewport ---- */
  useIsoLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 921px)");
    const update = () => {
      setDesktop(mq.matches);
      setMenuOpen(false);
      setPinned(false);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  /* ---- scroll: active section, direction, progress ---- */
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    let turn = window.scrollY; // where the current scroll direction started
    let last = turn;
    let raf = 0;

    const read = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      ring.current?.style.setProperty(
        "stroke-dashoffset",
        String(1 - Math.min(1, max > 0 ? y / max : 0)),
      );

      if ((y > last) !== (last > turn)) turn = last;
      last = y;
      if (y - turn > 24) {
        setScrollingUp(false);
        // Don't collapse under someone navigating the menu by keyboard.
        if (!island.current?.querySelector(":focus-visible")) setPinned(false);
      } else if (turn - y > 60) {
        setScrollingUp(true);
      }
      setAtTop(y < 80);

      const line = y + window.innerHeight * 0.4;
      let current = "home";
      for (const s of sections) if (s.offsetTop <= line) current = s.id;
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  /* ---- morph: size the pill to the active view ---- */
  useIsoLayoutEffect(() => {
    const el = views.current[view];
    if (!el) return;
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [view]);

  /* ---- gliding highlight behind the desktop links ---- */
  const target = pointed ?? active;
  useIsoLayoutEffect(() => {
    const place = () => {
      const el = links.current[target];
      setGlider(el ? { x: el.offsetLeft, w: el.offsetWidth } : { x: 0, w: 0 });
    };
    place();
    document.fonts?.ready.then(place);
  }, [target, desktop]);

  /* ---- closing and focus ---- */
  useEffect(() => {
    if (view === "full" && focusFull.current) {
      focusFull.current = false;
      links.current[active]?.focus();
      if (active === "contact") links.current.home?.focus();
    }
    if (view === "menu") views.current.menu?.querySelector("a")?.focus({ preventScroll: true });
  }, [view, active]);

  useEffect(() => {
    if (!menuOpen && !pinned) return;
    const close = () => {
      setMenuOpen(false);
      setPinned(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!island.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const inside = island.current?.contains(document.activeElement);
      close();
      if (inside) requestAnimationFrame(() => opener.current?.focus());
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen, pinned]);

  const open = (fromKeyboard: boolean) => {
    if (!desktop) return setMenuOpen(true);
    focusFull.current = fromKeyboard;
    setPinned(true);
  };

  const viewProps = (name: View) => ({
    ref: (el: HTMLDivElement | null) => {
      views.current[name] = el;
    },
    className: `island-view island-${name}${view === name ? " on" : ""}`,
    inert: view !== name,
  });

  const inProjects = active === "projects";
  const label = LABELS[active] ?? "Home";
  const github = { href: CONTACT.github, target: "_blank", rel: "noopener" };

  return (
    <header className="island-wrap">
      <div
        ref={island}
        className={`island${size ? " ready" : ""}`}
        style={size ? { width: size.w, height: size.h } : undefined}
        onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) {
            setPinned(false);
            setMenuOpen(false);
          }
        }}
      >
        <div {...viewProps("msg")} aria-hidden="true">
          <span className={`island-status ${lastMessage.kind}`}>
            {lastMessage.kind === "ok" && <Check />}
            {lastMessage.kind === "err" && "!"}
          </span>
          {lastMessage.text}
        </div>

        <div {...viewProps("full")}>
          <a href="#home" className="brand">
            <span className="brand-mark">
              <Image src="/memoji.png" alt="" width={36} height={36} />
            </span>
            Muhammad&nbsp;Waris
          </a>
          <nav className="island-links" aria-label="Main" onPointerLeave={() => setPointed(null)}>
            <span
              className="island-glider"
              aria-hidden="true"
              style={{ width: glider.w, transform: `translateX(${glider.x}px)`, opacity: glider.w ? 1 : 0 }}
            />
            {NAV_LINKS.map((l) => {
              const id = l.href.slice(1);
              return (
                <a
                  key={id}
                  href={l.href}
                  ref={(el) => {
                    links.current[id] = el;
                  }}
                  className={target === id ? "lit" : ""}
                  aria-current={active === id ? "true" : undefined}
                  onPointerEnter={() => setPointed(id)}
                >
                  {l.label}
                </a>
              );
            })}
          </nav>
          {inProjects && (
            <a {...github} className="island-icon" aria-label="GitHub (opens in a new tab)">
              <GitHub />
            </a>
          )}
          <a href="#contact" className="island-cta">
            Contact <ArrowRight />
          </a>
        </div>

        <div {...viewProps("compact")}>
          <button
            ref={opener}
            type="button"
            className="island-open"
            aria-label={`Open menu. Current section: ${label}`}
            aria-expanded={menuOpen}
            onClick={(e) => open(e.detail === 0)}
          >
            <span className="brand-mark">
              <Image src="/memoji.png" alt="" width={36} height={36} />
            </span>
            <span className="island-label" key={label}>
              {!desktop && atTop ? "Muhammad Waris" : label}
            </span>
            <span className="island-ring">
              <svg viewBox="0 0 28 28" aria-hidden="true">
                <circle cx="14" cy="14" r="12.5" />
                <circle ref={ring} cx="14" cy="14" r="12.5" pathLength={1} className="bar" />
              </svg>
              <i className="island-burger" />
            </span>
          </button>
          {inProjects && (
            <a {...github} className="island-chip">
              GitHub <ArrowUpRight />
            </a>
          )}
        </div>

        <div {...viewProps("menu")}>
          <div className="island-menu-head">
            <span className="brand">
              <span className="brand-mark">
                <Image src="/memoji.png" alt="" width={36} height={36} />
              </span>
              Muhammad&nbsp;Waris
            </span>
            <button
              type="button"
              className="island-close"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <i />
            </button>
          </div>
          <nav aria-label="Main">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                aria-current={active === l.href.slice(1) ? "true" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="island-menu-actions">
            <a href="#contact" className="btn btn-accent" onClick={() => setMenuOpen(false)}>
              Contact <ArrowRight />
            </a>
            <a
              href={RESUME}
              download
              className="btn btn-on-dark"
              onClick={() => notifyIsland("Resume downloading")}
            >
              Resume <Download />
            </a>
          </div>
        </div>
      </div>
      <noscript>
        <style>{`.island-msg{display:none!important}.island-full{position:static!important;opacity:1!important;transform:none!important;flex-wrap:wrap}`}</style>
      </noscript>
    </header>
  );
}
