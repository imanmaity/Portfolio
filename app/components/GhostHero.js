"use client";
import { useEffect, useRef } from "react";
import Typed from "./Typed";

// Hero with a mouse-reactive ghost word behind the cut-out portrait.
// The word drifts opposite to the cursor and lights up under it. Pure CSS vars:
// no re-renders. Disabled on touch screens and when motion is reduced.
export default function GhostHero({ profile, links }) {
  const root = useRef(null);
  const ghost = useRef(null);

  useEffect(() => {
    const el = root.current;
    const g = ghost.current;
    if (!el || !g) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!matchMedia("(hover: hover)").matches) return;

    let raf = 0;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5; // -0.5..0.5
        const py = (e.clientY - r.top) / r.height - 0.5;
        const gr = g.getBoundingClientRect();
        el.style.setProperty("--px", px.toFixed(3));
        el.style.setProperty("--py", py.toFixed(3));
        g.style.setProperty("--mx", `${e.clientX - gr.left}px`);
        g.style.setProperty("--my", `${e.clientY - gr.top}px`);
        el.style.setProperty("--lit", "1");
      });
    };
    const leave = () => {
      el.style.setProperty("--px", "0");
      el.style.setProperty("--py", "0");
      el.style.setProperty("--lit", "0");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const [first, ...rest] = profile.name.split(" ");

  return (
    <main id="top" className="gh" ref={root}>
      <div className="gh__glow" aria-hidden="true" />
      <div className="gh__ghost" ref={ghost} aria-hidden="true">
        {profile.ghostWord}
      </div>

      {profile.photo && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="gh__photo rise" style={{ "--d": "150ms" }} src={profile.photo} alt={profile.name} />
      )}
      <div className="gh__fade" aria-hidden="true" />

      <div className="gh__copy">
        <span className="status rise" style={{ "--d": "0ms" }}>
          <span className="status__dot" aria-hidden="true" />
          {profile.status}
        </span>
        <p className="gh__hi rise" style={{ "--d": "60ms" }}>Hi, I&apos;m</p>
        <h1 className="gh__name rise" style={{ "--d": "120ms" }} aria-label={profile.name}>
          <span className="gh__first">{first}</span>
          <br />
          <span>{rest.join(" ")}</span>
        </h1>
        <p className="role rise" style={{ "--d": "200ms" }}>
          <Typed words={profile.roles} />
        </p>
        <p className="bio rise" style={{ "--d": "260ms" }}>{profile.bio}</p>
        <div className="hero__cta rise" style={{ "--d": "330ms" }}>
          <a className="btn btn--solid" href="#projects">
            View projects <i>→</i>
          </a>
          <a className="btn" href="#resume">
            Resume <i>↓</i>
          </a>
        </div>
        {links.length > 0 && (
          <nav className="links rise" style={{ "--d": "400ms" }} aria-label="Social links">
            {links.map((l) => (
              <a key={l.label} className="link" href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
                <span className="link__arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </nav>
        )}
      </div>

      <div className="gh__tags rise" style={{ "--d": "300ms" }}>
        <span className="gh__tag1">{profile.tagTop}</span>
        <span className="gh__tag2">
          {profile.tagline[0]}
          <br />
          <span className="x">×</span> {profile.tagline[1]}
        </span>
      </div>

      <a href="#about" className="scrollcue" aria-label="Scroll to about">
        <span />
      </a>
    </main>
  );
}
