"use client";

import { useEffect, useRef, useState } from "react";
import HeroScene from "./HeroScene";
import CursorTrail from "./CursorTrail";
import type { Work } from "../lib/works";

const SPANS = ["span-7", "span-5", "span-5", "span-7", "span-6", "span-6", "span-4", "span-8", "span-4"];

export default function HomeClient({ works }: { works: Work[] }) {
  const [active, setActive] = useState<Work | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const reel = works.find((w) => w.featured) ?? works[0];

  // subtle pointer parallax on the hero layers
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)").matches) return;
    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const step = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      hero.style.setProperty("--px", cx.toFixed(3));
      hero.style.setProperty("--py", cy.toFixed(3));
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(step) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(step);
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  // reveal on scroll
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".work-card").forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  // esc closes lightbox
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <CursorTrail />

      <nav className="nav">
        <a className="nav-logo" href="#top" aria-label="Raja Usman Rauf — back to top">
          RAJA<span>.</span>USMAN
        </a>
        <div className="nav-links">
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#process">PROCESS</a>
          <a href="#contact">CONTACT</a>
        </div>
      </nav>

      {/* ---------------- HERO ---------------- */}
      <header className="hero" id="top" ref={heroRef}>
        <div className="hero-stage">
          <div className="hero-word" aria-hidden="true">
            <span className="hero-word-glow">PORTFOLIO</span>
            <span className="hero-word-extrude">PORTFOLIO</span>
            <span className="hero-word-face">PORTFOLIO</span>
            <span className="hero-word-reflect">PORTFOLIO</span>
          </div>
          <HeroScene />
          <figure className="hero-portrait">
            <div className="hero-portrait-halo" aria-hidden="true" />
            <img
              className="hero-portrait-img"
              src="/usman.webp"
              width={698}
              height={1400}
              alt="Raja Usman Rauf, video editor, standing in a navy double-breasted blazer"
              fetchPriority="high"
              decoding="async"
            />
          </figure>
        </div>

        <div className="hero-scrim" aria-hidden="true" />

        <div className="hero-rail">
          <p className="hero-eyebrow">Video Editor · Motion Designer</p>
          <h1 className="hero-name">Raja Usman</h1>
          <p className="hero-sub">
            Raja Usman Rauf — a professional video editor &amp; motion designer
            with 4+ years of experience. I turn raw footage into YouTube
            documentaries, map animations, cinematic brand films and
            scroll-stopping motion graphics that keep audiences watching.
          </p>
          <div className="hero-cta">
            {reel && (
              <button type="button" className="btn btn-primary" onClick={() => setActive(reel)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch the reel
              </button>
            )}
            <a className="btn btn-ghost" href="#contact">
              Get in touch
            </a>
          </div>
        </div>

        <span className="hero-badge">
          <i /> Available for freelance projects
        </span>
        <div className="scroll-hint">Scroll</div>
      </header>

      {/* ---------------- WORK ---------------- */}
      <section className="section" id="work">
        <div className="section-label">Selected work</div>
        <h2 className="section-title">Edits that move.</h2>
        <p className="section-lead">
          A few recent cuts — click any card to watch. Hover for the story
          behind each edit.
        </p>
        <div className="work-grid">
          {works.map((w, i) => (
            <article
              key={w.id}
              className={`work-card ${SPANS[i % SPANS.length]}`}
              onClick={() => setActive(w)}
              onMouseEnter={() => setHoverId(w.id)}
              onMouseLeave={() => setHoverId(null)}
            >
              <div className="work-media">
                {hoverId === w.id ? (
                  <video
                    src={`${w.video}#t=0.1`}
                    poster={w.poster}
                    muted
                    loop
                    autoPlay
                    playsInline
                  />
                ) : (
                  <img src={w.poster} alt={w.title} loading="lazy" />
                )}
                <div className="play-badge">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="#fff">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
                <div className="work-overlay">
                  <div className="work-cat">{w.category}</div>
                  <div className="work-title">{w.title}</div>
                  <p className="work-desc">{w.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------------- ABOUT ---------------- */}
      <section className="section" id="about">
        <div className="about-wrap">
          <div className="about-img">
            <img src="/posters/about.jpg" alt="Editing workspace" />
          </div>
          <div>
            <div className="section-label">About</div>
            <h2 className="section-title">
              Every frame earns its place.
            </h2>
            <p className="section-lead">
              I&apos;m Raja Usman Rauf — a professional video editor and motion
              designer based in Islamabad, Pakistan, with 4+ years of
              experience. Since January 2023 I&apos;ve worked self-employed with
              YouTube creators, businesses, brands and agencies worldwide,
              specialising in documentary editing, map animations, real estate
              and sports content, motion graphics and promotional films. I&apos;m
              passionate about visual storytelling — transforming creative
              ideas into engaging, high-quality videos with sharp attention to
              detail, professional quality and on-time delivery.
            </p>
            <ul className="about-skills" aria-label="Skills and services">
              {[
                "Documentary & YouTube editing",
                "Motion graphics & animation",
                "Map animations",
                "Cinematic editing & colour grading",
                "Real estate video",
                "Sports edits",
                "Promotional & brand content",
                "Sound design",
                "Graphics & thumbnails",
              ].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <p className="about-tools">
              Toolkit — <span>Adobe Premiere Pro</span>
              <span>After Effects</span>
              <span>Photoshop</span>
              <span>DaVinci Resolve</span>
            </p>
            <div className="about-stats">
              <div className="stat">
                <b>4+</b>
                <span>Years editing</span>
              </div>
              <div className="stat">
                <b>200+</b>
                <span>Projects delivered</span>
              </div>
              <div className="stat">
                <b>48h</b>
                <span>Typical turnaround</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- PROCESS ---------------- */}
      <section className="section" id="process">
        <div className="section-label">Process</div>
        <h2 className="section-title">From brief to final cut.</h2>
        <div className="process-list">
          {[
            {
              n: "01",
              t: "Brief & footage review",
              d: "We talk through the story, references and deadline. I review the footage and map the strongest moments before a single cut is made.",
            },
            {
              n: "02",
              t: "Rough cut & pacing",
              d: "Structure first — the narrative spine, the pacing, the moments that hook. You see a rough cut early so direction stays sharp.",
            },
            {
              n: "03",
              t: "Sound, grade & polish",
              d: "Sound design, colour grade, motion graphics and the final 5% of polish that makes an edit feel premium.",
            },
          ].map((s) => (
            <div className="process-step" key={s.n}>
              <div className="process-num">{s.n}</div>
              <div>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- CONTACT ---------------- */}
      <section className="section contact" id="contact">
        <div className="section-label" style={{ justifyContent: "center" }}>
          Contact
        </div>
        <h2>
          Let&apos;s cut something
          <br />
          <em>worth watching.</em>
        </h2>
        <div className="hero-cta" style={{ justifyContent: "center" }}>
          <a
            className="btn btn-primary"
            href="mailto:gr2922005@gmail.com?subject=Project%20enquiry"
          >
            gr2922005@gmail.com
          </a>
          <a
            className="btn btn-ghost"
            href="https://www.linkedin.com/in/raja-usman-a9036a335"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </div>
        <p className="contact-loc">
          linkedin.com/in/raja-usman-a9036a335 · Islamabad, Pakistan — available worldwide
        </p>
      </section>

      <footer>
        <span>© {new Date().getFullYear()} Raja Usman Rauf — Video Editor &amp; Motion Designer</span>
        <a href="/admin">
          Owner login
        </a>
      </footer>

      {/* ---------------- LIGHTBOX ---------------- */}
      {active && (
        <div className="lightbox" onClick={() => setActive(null)}>
          <button className="lightbox-close" aria-label="Close">
            ✕
          </button>
          <div className="lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <video src={active.video} poster={active.poster} controls autoPlay />
            <div className="lightbox-meta">
              <div>
                <div className="work-cat">{active.category}</div>
                <div className="work-title">{active.title}</div>
              </div>
              <p className="work-desc" style={{ maxHeight: "none", opacity: 1 }}>
                {active.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
