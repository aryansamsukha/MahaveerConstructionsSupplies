import { Link } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const HEADLINE_WORDS = ["Turn", "project", "scale", "into", "silky-smooth", "site", "delivery."];

export function GsapTextShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      // 1. Curly-brace tag entrance
      tl.from(".gsap-brace-tag", {
        opacity: 0,
        y: -14,
        duration: 0.5,
        ease: "power3.out",
      });

      // 2. Gradient title character-by-character 3D flip reveal
      tl.from(
        ".gsap-title-char",
        {
          yPercent: 120,
          rotateX: -75,
          opacity: 0,
          duration: 0.7,
          stagger: 0.045,
          ease: "back.out(1.6)",
        },
        "-=0.25",
      );

      // 3. Statement word/char staggered complex reveal
      tl.from(
        ".gsap-statement-char",
        {
          yPercent: 115,
          rotateX: -65,
          opacity: 0,
          duration: 0.65,
          stagger: 0.018,
          ease: "power4.out",
        },
        "-=0.4",
      );

      // 4. Pill CTA button pop
      tl.from(
        ".gsap-pill-cta",
        {
          opacity: 0,
          y: 16,
          scale: 0.92,
          duration: 0.5,
          ease: "power3.out",
        },
        "-=0.35",
      );

      // Scroll-scrubbed architectural arch rotation & subtle float
      gsap.fromTo(
        ".gsap-arch-svg",
        { rotate: -14, scale: 0.9 },
        {
          rotate: 12,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="gsap-showcase"
      aria-label="Mahaveer Engineering & Supply Text Showcase"
    >
      <div className="container gsap-showcase-inner">
        <div className="gsap-brace-tag">
          <span>&#123;</span> Mahaveer&reg; Supply <span>&#125;</span>
        </div>

        <div className="gsap-showcase-grid">
          <div className="gsap-arch-wrap" aria-hidden="true">
            <svg viewBox="0 0 280 260" fill="none" className="gsap-arch-svg">
              <defs>
                <linearGradient id="mahaveerArchGrad" x1="20" y1="240" x2="250" y2="20" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38bdf8" />
                  <stop offset="48%" stopColor="#d98238" />
                  <stop offset="100%" stopColor="#f5c98b" />
                </linearGradient>
                <linearGradient id="mahaveerOrbGrad" x1="150" y1="120" x2="250" y2="230" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f5c98b" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.55" />
                </linearGradient>
              </defs>
              <path
                d="M44 215C44 128 84 42 140 42C196 42 236 128 236 215C236 236 216 248 194 248C172 248 156 234 156 212V148C156 138 149 131 140 131C131 131 124 138 124 148V212C124 234 108 248 86 248C64 248 44 236 44 215Z"
                fill="url(#mahaveerArchGrad)"
              />
              <circle cx="195" cy="196" r="48" fill="url(#mahaveerOrbGrad)" />
            </svg>
          </div>

          <div className="gsap-showcase-copy">
            <h2 className="gsap-showcase-title" aria-label="Precision">
              {"Precision".split("").map((char, idx) => (
                <span key={idx} className="gsap-char-mask">
                  <span className="gsap-title-char">{char}</span>
                </span>
              ))}
            </h2>

            <p className="gsap-showcase-statement" aria-label={HEADLINE_WORDS.join(" ")}>
              {HEADLINE_WORDS.map((word, wIdx) => (
                <span key={wIdx} className="gsap-word-wrap">
                  {word.split("").map((char, cIdx) => (
                    <span key={cIdx} className="gsap-char-mask">
                      <span className="gsap-statement-char">{char}</span>
                    </span>
                  ))}
                  {wIdx < HEADLINE_WORDS.length - 1 && "\u00A0"}
                </span>
              ))}
            </p>

            <div className="gsap-pill-cta">
              <Link to="/solutions" className="gsap-outline-pill">
                Explore Solutions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
