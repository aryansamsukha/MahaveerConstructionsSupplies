import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function GsapKineticBand() {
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
      // Horizontal scroll-scrubbed kinetic headline (GSAP.com style)
      gsap.fromTo(
        ".kinetic-track",
        { xPercent: 4 },
        {
          xPercent: -22,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        },
      );

      // Pop-in tilted sticker badges with back.out spring
      gsap.from(".kinetic-sticker", {
        scale: 0,
        rotation: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "back.out(2.1)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
          once: true,
        },
      });

      // Gentle ambient float on geometric accents
      gsap.to(".kinetic-shape-float", {
        y: -14,
        rotation: 12,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        stagger: 0.4,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="kinetic-band"
      aria-label="Project scale and guidance highlight"
    >
      <div className="kinetic-shape kinetic-shape-circle kinetic-shape-float" aria-hidden="true" />
      <div className="kinetic-shape kinetic-shape-diamond kinetic-shape-float" aria-hidden="true" />
      <div className="kinetic-shape kinetic-shape-arc" aria-hidden="true" />

      <div className="kinetic-viewport">
        <div className="kinetic-track">
          <span className="kinetic-word">Built for</span>
          <span className="kinetic-pill kinetic-pill-copper">
            Project Scale
            <span className="kinetic-sticker kinetic-sticker-a">Bulk Ready</span>
            <span className="kinetic-sticker kinetic-sticker-b">6+ Brands</span>
          </span>
          <span className="kinetic-word">Backed by</span>
          <span className="kinetic-pill kinetic-pill-light">
            Guidance
            <span className="kinetic-sticker kinetic-sticker-c">TDS Support</span>
          </span>
          <span className="kinetic-word kinetic-word-serif">Built to Last.</span>
        </div>
      </div>
    </section>
  );
}
