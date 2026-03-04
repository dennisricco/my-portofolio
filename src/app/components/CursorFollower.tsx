"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function CursorFollower() {
  const ringRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const innerGlowRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const ring = ringRef.current;
    const spotlight = spotlightRef.current;
    const inner = innerGlowRef.current;
    const trail = trailRef.current;
    if (!ring || !spotlight || !inner || !trail) return;

    gsap.set([ring, spotlight, inner, trail], { xPercent: -50, yPercent: -50 });

    const onMove = (e: MouseEvent) => {
      gsap.to(ring, { x: e.clientX, y: e.clientY, duration: 0.18, ease: "power2.out" });
      gsap.to(trail, { x: e.clientX, y: e.clientY, duration: 0.45, ease: "power2.out" });
      gsap.to(inner, { x: e.clientX, y: e.clientY, duration: 0.55, ease: "power2.out" });
      gsap.to(spotlight, { x: e.clientX, y: e.clientY, duration: 1.1, ease: "power3.out" });
    };

    const handleEnter = () => {
      gsap.to(ring, { scale: 3.2, borderColor: "rgba(251,113,133,1)", duration: 0.3 });
      gsap.to(trail, { scale: 4, opacity: 1, duration: 0.4 });
      gsap.to(inner, { scale: 2, opacity: 1, duration: 0.4 });
      gsap.to(spotlight, { scale: 1.6, opacity: 1, duration: 0.5 });
    };
    const handleLeave = () => {
      gsap.to(ring, { scale: 1, borderColor: "rgba(251,113,133,0.8)", duration: 0.4 });
      gsap.to(trail, { scale: 1, opacity: 0.8, duration: 0.4 });
      gsap.to(inner, { scale: 1, opacity: 1, duration: 0.4 });
      gsap.to(spotlight, { scale: 1, opacity: 1, duration: 0.6 });
    };

    window.addEventListener("mousemove", onMove);
    const targets = document.querySelectorAll("a, button, .bento-item, .project-card");
    targets.forEach(el => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      targets.forEach(el => {
        el.removeEventListener("mouseenter", handleEnter);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Outer wide spotlight — 700px soft glow */}
      <div
        ref={spotlightRef}
        className="fixed top-0 left-0 pointer-events-none z-[9995] hidden md:block"
        style={{
          width: "700px", height: "700px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251,113,133,0.12) 0%, rgba(253,164,175,0.06) 35%, rgba(251,113,133,0.02) 60%, transparent 75%)",
          mixBlendMode: "screen",
          willChange: "transform",
        }}
      />

      {/* Inner tight glow — 220px bright core */}
      <div
        ref={innerGlowRef}
        className="fixed top-0 left-0 pointer-events-none z-[9996] hidden md:block"
        style={{
          width: "220px", height: "220px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251,113,133,0.20) 0%, rgba(253,164,175,0.10) 50%, transparent 75%)",
          mixBlendMode: "screen",
          willChange: "transform",
        }}
      />

      {/* Medium trailing blur dot */}
      <div
        ref={trailRef}
        className="fixed top-0 left-0 pointer-events-none z-[9997] hidden md:block"
        style={{
          width: "18px", height: "18px",
          borderRadius: "50%",
          background: "rgba(253,164,175,0.45)",
          filter: "blur(4px)",
          opacity: 0.45,
          willChange: "transform",
        }}
      />

      {/* Sharp ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        style={{
          width: "28px", height: "28px",
          borderRadius: "50%",
          border: "1.5px solid rgba(251,113,133,0.8)",
          mixBlendMode: "difference",
          willChange: "transform",
        }}
      />
    </>
  );
}