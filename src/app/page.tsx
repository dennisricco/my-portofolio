"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CursorFollower from "./components/CursorFollower";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// ─── DATA ───────────────────────────────────────────────────────────────────
const PROJECTS = [
  {
    id: "01",
    label: "ENVIRONMENTAL ASSESSMENT",
    title: "ERHA & Wastewater\nSurvey, BAPPEDA Jombang",
    description:
      "Conducted Environmental and Health Risk Assessments (ERHA) across districts in Jombang Regency. Performed on-site sanitation surveys, evaluated WWTP and SPALDS infrastructure, and collaborated to develop the Domestic Wastewater Management Master Plan (RISPAL).",
    tags: ["#ERHA", "#WWTP", "#SPALDS", "#Env. Engineering"],
    image: "/bapedda.jpeg",
    images: null as string[] | null,
    alt: "ERHA & Sanitation Survey — BAPPEDA Jombang",
  },
  {
    id: "02",
    label: "HSE INTERNSHIP",
    title: "HSSE Implementation\nPT Pelindo & WIKA-WEGE",
    description:
      "Managed terminal safety databases at PT Pelindo Terminal Petikemas. Implemented ISO 14001 at PT WIKA-WEGE KSO — hazard monitoring, RCA audits, QHSSE patrols, and occupational K3 practices across active construction projects.",
    tags: ["#ISO 14001", "#ISO 45001", "#K3", "#RCA", "#HSSE"],
    image: null as string | null,
    images: ["/hse-wika-v2.jpeg", "/pelindo-v2.jpeg", "/pelindo2-v2.jpeg"],
    alt: "HSSE Internship — PT Pelindo & WIKA-WEGE",
  },
  {
    id: "03",
    label: "OPERATIONS & LOGISTICS",
    title: "Fuel Distribution\nDispatch System",
    description:
      "Coordinating Pertamina's fuel distribution operations at PT Prolindo Aditya Prima — processing MS2 delivery schedules, monitoring dispatch via MySAP ERP, OMEGA, and SCADA systems, and preparing comprehensive operational performance reports.",
    tags: ["#MySAP ERP", "#SCADA", "#OMEGA", "#Operations"],
    image: "/dispatch-v2.jpeg",
    images: null as string[] | null,
    alt: "Fuel Distribution — PT Prolindo Aditya Prima",
  },
];

const TOOLS = ["ArcGIS", "QGIS", "AutoCAD", "MySAP", "SCADA", "Ms. Office", "Canva"]; // Updated TOOLS array

const STATS = [ // Updated STATS array
  { display: "3.44", numValue: 3.44, suffix: "", decimals: 2, label: "GPA \u2014 ITS Env. Engineering" },
  { display: "5+", numValue: 5, suffix: "+", decimals: 0, label: "Internships & Field Roles" },
  { display: "5", numValue: 5, suffix: "", decimals: 0, label: "Certifications" },
];

const MARQUEE_ITEMS = [
  "HSSE Management", "ISO 14001", "ISO 45001", "ERHA",
  "K3 Safety", "GIS Analysis", "AutoCAD", "ArcGIS",
  "EPANET", "ERP Systems", "MySAP", "SCADA",
  "Environmental Engineering", "Risk Assessment", "Compliance Monitoring",
];

// ─── FLIP GALLERY ────────────────────────────────────────────────────────────
const FlipGallery = ({ images, alt, autoPlayInterval = 3200 }: { images: string[], alt: string, autoPlayInterval?: number }) => { // Updated FlipGallery signature
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const next = (index + 1) % images.length;

  useEffect(() => {
    const timer = setInterval(() => {
      // Start flip
      setFlipped(true);
      // After flip completes, advance index and reset
      setTimeout(() => {
        setIndex((i) => (i + 1) % images.length);
        setFlipped(false);
      }, 600);
    }, autoPlayInterval); // Used autoPlayInterval
    return () => clearInterval(timer);
  }, [images.length, autoPlayInterval]); // Added autoPlayInterval to dependencies

  const goTo = (i: number) => {
    if (i === index) return;
    setFlipped(true);
    setTimeout(() => { setIndex(i); setFlipped(false); }, 600);
  };

  return (
    <div className="relative w-full h-full" style={{ perspective: "1200px" }}>

      {/* 3D Flip Card */}
      <div
        className="w-full h-full relative transition-transform duration-[600ms] ease-in-out"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front face — current image */}
        <div
          className="absolute inset-0"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          <Image
            src={images[index]}
            alt={`${alt} ${index + 1}`}
            fill
            className="object-cover"
            priority={index === 0}
          />
        </div>

        {/* Back face — next image */}
        <div
          className="absolute inset-0"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <Image
            src={images[next]}
            alt={`${alt} ${next + 1}`}
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Rose glow edge during flip */}
      <div
        className="absolute inset-0 pointer-events-none z-10 rounded-2xl transition-opacity duration-300"
        style={{
          boxShadow: "inset 0 0 40px rgba(251,113,133,0.25)",
          opacity: flipped ? 1 : 0,
        }}
      />

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === index
              ? "bg-rose-400 w-6 shadow-sm shadow-rose-400/60"
              : "bg-white/30 w-1.5 hover:bg-white/60"
              }`}
          />
        ))}
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-black/50 to-transparent z-[5] pointer-events-none" />
    </div>
  );
}


// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function Portfolio() {
  const container = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) setScrollProgress((window.scrollY / total) * 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useGSAP(
    () => {
      if (!container.current || !scrollRef.current) return;

      // Hero entrance
      const tl = gsap.timeline();
      tl.from(".hero-label", { y: 20, opacity: 0, duration: 1, ease: "power3.out" })
        .from(".hero-title", { y: 100, opacity: 0, duration: 1.5, ease: "power4.out", stagger: 0.15 }, "-=0.6")
        .from(".hero-sub", { opacity: 0, y: 20, duration: 1 }, "-=0.8")
        .from(".hero-cta", { opacity: 0, y: 15, duration: 0.8 }, "-=0.6")
        .from(".scroll-indicator", { opacity: 0, duration: 1 }, "-=0.5");

      // Horizontal scroll for projects
      const sections = gsap.utils.toArray<HTMLElement>(".project-card");
      gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: ".scroll-container",
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          end: () => "+=" + (scrollRef.current?.offsetWidth || 0),
        },
      });

      // Bento grid entrance
      gsap.from(".bento-item", {
        y: 50,
        opacity: 0,
        scale: 0.95,
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".bento-grid",
          start: "top 80%",
        },
      });

      // About section entrance
      gsap.from(".about-item", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 80%",
        },
      });

      // Stat counters
      gsap.from(".stat-item", {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        stagger: 0.12,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: ".stats-row",
          start: "top 85%",
        },
      });

      // Footer reveal
      gsap.from(".footer-content", {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "footer",
          start: "top 85%",
        },
      });
      // Magnetic buttons
      const magneticBtns = gsap.utils.toArray<HTMLElement>(".magnetic-btn");
      magneticBtns.forEach((btn) => {
        const onMove = (e: MouseEvent) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.25;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.25;
          gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: "power2.out" });
        };
        const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1,0.4)" });
        btn.addEventListener("mousemove", onMove);
        btn.addEventListener("mouseleave", onLeave);
      });

      // Stat number counters
      const statEls = gsap.utils.toArray<HTMLElement>(".stat-number");
      statEls.forEach((el, i) => {
        const stat = STATS[i];
        if (!stat) return;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: stat.numValue,
          duration: 2.2,
          ease: "power2.out",
          scrollTrigger: { trigger: ".stats-row", start: "top 85%" },
          onUpdate() {
            el.textContent = obj.val.toFixed(stat.decimals) + stat.suffix;
          },
        });
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="bg-[#0f0d0e] text-white selection:bg-rose-500/30 relative min-h-screen">

      {/* ── SCROLL PROGRESS BAR ──────────────────────────────────────────── */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-rose-400 via-pink-300 to-rose-400 z-[200] transition-[width] duration-75 ease-linear"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* ── CUSTOM CURSOR ─────────────────────────────────────────────────── */}
      <CursorFollower />

      {/* ── NAVIGATION ────────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full px-8 md:px-12 py-6 flex justify-between items-center z-[100] mix-blend-difference">
        <div className="font-bold tracking-tighter text-xl group">
          <div className="overflow-hidden h-8">
            <span className="block leading-8 group-hover:-translate-y-full transition-transform duration-500">ENV.TECH</span>
            <span className="block leading-8 text-rose-400 group-hover:-translate-y-full transition-transform duration-500">PORTFOLIO</span>
          </div>
        </div>
        <div className="flex gap-5 md:gap-8 text-[9px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.3em] font-medium">
          <a href="#work" className="hover:text-rose-300 transition-colors duration-300">Work</a>
          <a href="#about" className="hidden sm:block hover:text-rose-300 transition-colors duration-300">Expertise</a>
          <a href="#profile" className="hidden sm:block hover:text-rose-300 transition-colors duration-300">About</a>
          <a href="#contact" className="hover:text-rose-300 transition-colors duration-300">Contact</a>
        </div>
      </nav>

      {/* ── SECTION 1: HERO ───────────────────────────────────────────────── */}
      <section className="relative h-screen flex flex-col justify-center items-center px-6 overflow-hidden">
        {/* Ambient lights */}
        <div className="absolute top-[-20%] right-[-10%] w-[700px] h-[700px] bg-rose-500/8 rounded-full blur-[180px] pointer-events-none" />
        <div className="absolute bottom-[-10%] left-[-15%] w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-rose-500/3 rounded-full blur-[100px] pointer-events-none" />

        {/* Floating Light Bubbles */}
        {[
          { l: "10%", t: "20%", s: 150, blur: 30, dur: "12s", del: "0s", c: "rgba(251,113,133,0.4)" },
          { l: "85%", t: "15%", s: 200, blur: 40, dur: "15s", del: "2s", c: "rgba(253,164,175,0.3)" },
          { l: "40%", t: "60%", s: 250, blur: 50, dur: "18s", del: "1s", c: "rgba(251,113,133,0.35)" },
          { l: "70%", t: "80%", s: 150, blur: 40, dur: "14s", del: "3s", c: "rgba(255,255,255,0.2)" },
          { l: "20%", t: "85%", s: 220, blur: 45, dur: "16s", del: "0.5s", c: "rgba(253,164,175,0.4)" },
          { l: "60%", t: "10%", s: 120, blur: 25, dur: "10s", del: "4s", c: "rgba(251,113,133,0.5)" },
          { l: "15%", t: "50%", s: 180, blur: 35, dur: "13s", del: "1.5s", c: "rgba(255,255,255,0.15)" },
          { l: "80%", t: "50%", s: 240, blur: 60, dur: "17s", del: "2.5s", c: "rgba(251,113,133,0.3)" },
        ].map((p, i) => (
          <div
            key={i}
            className="particle absolute rounded-full pointer-events-none mix-blend-screen"
            style={{
              left: p.l, top: p.t,
              width: p.s, height: p.s,
              background: `radial-gradient(circle at center, ${p.c} 0%, transparent 60%)`,
              filter: `blur(${p.blur}px)`,
              "--dur": p.dur,
              animationDelay: p.del,
            } as React.CSSProperties}
          />
        ))}

        <div className="z-10 text-center max-w-6xl w-full">
          {/* Label */}
          <div className="overflow-hidden mb-6">
            <p className="hero-label text-rose-300 font-mono tracking-[0.4em] uppercase text-xs md:text-sm">
              HSE Specialist · Environmental Engineer · ITS Graduate
            </p>
          </div>

          {/* Hero title */}
          <div className="overflow-hidden">
            <h1 className="hero-title text-[13vw] md:text-[9rem] lg:text-[10rem] font-bold leading-[0.85] tracking-tighter">
              SAFE <span className="text-zinc-800">WORK.</span>
            </h1>
          </div>
          <div className="overflow-hidden mb-8">
            <h1 className="hero-title text-[13vw] md:text-[9rem] lg:text-[10rem] font-bold leading-[0.85] tracking-tighter">
              <span className="italic text-white">GREEN</span>{" "}
              <span className="text-rose-400">IMPACT.</span>
            </h1>
          </div>

          {/* Subtitle */}
          <div className="overflow-hidden">
            <p className="hero-sub mt-4 text-zinc-500 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
              Environmental Engineering graduate from ITS — specializing in HSE management,
              ISO 14001/45001, ERHA, and GIS-based environmental assessment.
            </p>
          </div>

          {/* CTAs */}
          <div className="hero-cta flex gap-4 justify-center mt-10 flex-wrap">
            <a
              href="#work"
              className="magnetic-btn px-8 py-3.5 bg-rose-400 text-white rounded-full font-bold uppercase text-xs tracking-widest hover:bg-rose-300 transition-all duration-300 hover:scale-105"
            >
              View Work
            </a>
            <a
              href="#contact"
              className="magnetic-btn px-8 py-3.5 border border-white/20 rounded-full font-bold uppercase text-xs tracking-widest hover:border-rose-400/50 hover:text-rose-300 transition-all duration-300"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30">
          <span className="text-[10px] uppercase tracking-widest font-mono">Scroll</span>
          <div className="w-[1px] h-10 bg-white/50" />
        </div>
      </section>

      {/* ── SECTION 2: HORIZONTAL PROJECTS ───────────────────────────────── */}
      <section id="work" className="scroll-container h-screen overflow-hidden bg-[#100d0f] border-t border-white/5">
        <div ref={scrollRef} className="flex h-full" style={{ width: `${PROJECTS.length * 100}vw` }}>

          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              className={`project-card w-screen h-full flex items-center justify-center p-8 md:p-20 ${index % 2 === 1 ? "bg-[#120d10]" : ""
                }`}
            >
              <div
                className={`relative grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-7xl w-full ${index % 2 === 1 ? "" : ""
                  }`}
              >

                {/* ── BIG BACKGROUND DECORATION ── */}
                <div className={`absolute top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 opacity-10 flex flex-col justify-center ${index % 2 === 1 ? "right-10 text-right" : "left-0 text-left"}`}>
                  <span className="text-[25vw] md:text-[20rem] font-bold leading-none tracking-tighter text-transparent" style={{ WebkitTextStroke: "2px rgba(251,113,133,0.8)" }}>
                    {project.id}
                  </span>
                  <span className="text-4xl md:text-5xl font-mono tracking-widest text-rose-400 opacity-50 ml-10">
                    PROJECT
                  </span>
                </div>

                {/* Text — alternates order */}
                <div className={`relative z-10 space-y-6 ${index % 2 === 1 ? "order-2" : "order-2 lg:order-1"}`}>

                  {/* Floating compass/crosshair accent */}
                  <div className="absolute -left-12 top-2 w-6 h-6 border-[0.5px] border-rose-400/30 rounded-full flex items-center justify-center animate-spin-slow opacity-0 md:opacity-100 mix-blend-screen">
                    <div className="w-[1px] h-full bg-rose-400/50" />
                    <div className="w-full h-[1px] bg-rose-400/50 absolute top-1/2 -translate-y-1/2" />
                  </div>

                  <span className="inline-block px-4 py-1.5 rounded-full border border-rose-400/20 bg-rose-400/5 text-rose-400 font-mono tracking-[0.3em] text-[10px] uppercase backdrop-blur-md">
                    {project.id} / {project.label}
                  </span>

                  <h3 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] whitespace-pre-line drop-shadow-lg relative inline-block">
                    {project.title}
                    {/* Tiny accent dot */}
                    <span className="absolute -top-4 -right-6 w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  </h3>

                  <p className="text-zinc-400 text-base md:text-lg leading-relaxed max-w-md drop-shadow backdrop-blur-sm">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-zinc-950/80 backdrop-blur-md rounded-full border border-white/10 text-[10px] uppercase font-mono tracking-widest text-zinc-400 hover:border-rose-400/50 hover:text-rose-300 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="pt-6">
                    <button className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] font-bold text-rose-400 hover:text-rose-300 transition-colors group">
                      <span>View Case Study</span>
                      <span className="w-8 h-[1px] bg-rose-400/50 group-hover:w-12 group-hover:bg-rose-300 transition-all duration-300" />
                      <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
                    </button>
                  </div>
                </div>

                {/* Image / Preview */}
                <div
                  className={`${index % 2 === 1 ? "order-1" : "order-1 lg:order-2"
                    } aspect-video rounded-2xl lg:rounded-3xl border border-white/10 overflow-hidden group relative animate-pulse-glow`}
                >
                  {project.images ? (
                    /* Multi-image flip card gallery */
                    <FlipGallery images={project.images} alt={project.alt} />
                  ) : project.image ? (
                    <Image
                      src={project.image}
                      alt={project.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    /* Project 3 — gradient placeholder */
                    <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-zinc-900 to-rose-950 flex flex-col items-center justify-center gap-4">
                      <div className="text-6xl font-bold text-rose-400/20 tracking-tighter font-mono">CO₂</div>
                      <div className="text-xs uppercase tracking-widest text-zinc-600 font-mono">Coming Soon</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ── SECTION 3: BENTO GRID SKILLS ─────────────────────────────────── */}
      <section id="about" className="pt-40 pb-32 px-6 max-w-7xl mx-auto relative mt-20 z-10">

        {/* Decorative Grid Background for Header */}
        <div className="absolute top-0 left-0 w-full h-[500px] pointer-events-none opacity-40 -z-10"
          style={{
            backgroundImage: "radial-gradient(rgba(251,113,133,0.4) 2px, transparent 2px)",
            backgroundSize: "32px 32px",
            maskImage: "radial-gradient(ellipse 70% 80% at 30% 30%, black 20%, transparent 60%)",
            WebkitMaskImage: "radial-gradient(ellipse 70% 80% at 30% 30%, black 20%, transparent 60%)"
          }}
        />

        <div className="relative z-10 grid md:grid-cols-12 gap-10 lg:gap-6 items-end mb-20 pl-6 md:pl-16">

          {/* Left Column: Big Title */}
          <div className="md:col-span-7 flex flex-col items-start relative">

            {/* Floating Technical Badge */}
            <div className="absolute -top-16 -left-6 flex items-center gap-2 px-3 py-1.5 bg-rose-500/10 border border-rose-500/30 rounded-full shadow-[0_0_20px_rgba(251,113,133,0.2)] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-rose-300 font-bold drop-shadow">SYS.READY // OVERVIEW</span>
            </div>

            <div className="pl-6 border-l-2 border-rose-500/50">
              <span className="text-rose-400 font-mono text-sm uppercase tracking-[0.3em]">Capabilities</span>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mt-2 tracking-tighter leading-[0.9] text-white drop-shadow-lg">
                Technical<br />
                <span className="text-zinc-500 italic font-light">Expertise.</span>
              </h2>
            </div>
          </div>

          {/* Right Column: Glassmorphism Log/Description */}
          <div className="md:col-span-5 flex justify-start md:justify-end">
            <div className="max-w-xs bg-zinc-900/40 backdrop-blur-md border border-white/5 rounded-2xl p-6 relative group hover:border-rose-500/30 transition-colors">
              <div className="absolute top-0 left-6 w-12 h-[1px] bg-rose-500/50" />
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[10px] font-mono text-rose-400 uppercase tracking-widest">Active Profile</span>
                <span className="w-full h-[1px] bg-white/5" />
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                Specialized in HSE management, environmental assessments, GIS spatial analysis, and ERP-based logistics operations.
              </p>
            </div>
          </div>

        </div>

        {/* BENTO GRID CONTAINER */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 auto-rows-[250px] md:auto-rows-auto md:h-[600px] w-full mt-8">

          {/* ── CARD 1: HSE (Radar & Pulse) ── */}
          <div className="md:col-span-2 md:row-span-2 bg-gradient-to-br from-zinc-900 to-zinc-950 border border-white/5 rounded-[2.5rem] p-8 md:p-10 flex flex-col justify-between group hover:border-rose-400/30 transition-all duration-700 relative overflow-hidden">

            {/* Radar Background Effects */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 rounded-full blur-3xl group-hover:bg-rose-500/10 transition-all duration-700 delay-100" />

            {/* Concentric rings representing HIRA/Scanning */}
            <div className="absolute top-4 -right-10 w-[200px] md:w-[300px] h-[200px] md:h-[300px] rounded-full border border-white/5 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity duration-1000">
              <div className="w-[150px] md:w-[200px] h-[150px] md:h-[200px] rounded-full border border-rose-400/20 animate-pulse flex items-center justify-center">
                <div className="w-[80px] md:w-[100px] h-[80px] md:h-[100px] rounded-full border border-rose-400/40 border-t-rose-400 animate-radar-spin" />
              </div>
            </div>

            <div className="text-4xl md:text-5xl animate-float w-fit drop-shadow-2xl z-10 mb-6 md:mb-0">🌍</div>

            <div className="space-y-4 z-10">
              <h4 className="text-2xl md:text-3xl lg:text-4xl font-bold italic tracking-tight text-white group-hover:text-rose-50 transition-colors">
                HSE & Environmental Management
              </h4>
              <p className="text-zinc-500 group-hover:text-zinc-400 leading-relaxed text-xs md:text-sm transition-colors duration-500 max-w-lg">
                Hazard Identification & Risk Assessment (HIRA), ISO 14001 / 45001 implementation,
                ERHA, K3 audits, wastewater system design, and compliance monitoring.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {["HIRA", "ERHA", "ISO 14001", "ISO 45001", "K3", "WWTP"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-[9px] md:text-[10px] uppercase tracking-widest font-mono text-zinc-300 border border-white/5 group-hover:border-rose-400/20 transition-all">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Hover mouse glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-rose-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          </div>

          {/* ── CARD 2: ERP & Operations (Data Stream Matrix) ── */}
          <div className="bento-item md:col-span-1 bg-rose-400 border border-rose-300 p-8 rounded-[2.5rem] text-white flex flex-col justify-between group overflow-hidden relative shadow-lg shadow-rose-900/50">
            {/* Background Data Stream Effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none overflow-hidden">
              <div className="flex w-full h-[200%] animate-data-stream font-mono text-[8px] leading-tight opacity-50 text-black/50 break-all select-none gap-2 px-2">
                {"10010101 MY-SAP 10100010 SCADA OP-2938 1101 ERHA 01001 MS2-OK START 10100 ".repeat(60)}
              </div>
            </div>

            <div className="text-3xl font-bold font-mono text-white/90 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-700 ease-out z-10 drop-shadow-md">
              ⚙️
            </div>

            <div className="z-10 mt-12">
              <h4 className="text-xl font-bold tracking-tighter leading-tight drop-shadow-sm">ERP & Operations</h4>
              <p className="text-rose-100 text-[11px] mt-2 leading-relaxed font-mono font-medium drop-shadow-sm">
                MySAP · OMEGA · SCADA
              </p>
            </div>
            {/* Bright hover overlay */}
            <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-500 pointer-events-none" />
          </div>

          {/* ── CARD 3: GIS (Map Grid Scanning) ── */}
          <div className="bento-item md:col-span-1 bg-zinc-900 border border-white/5 rounded-[2.5rem] p-8 flex flex-col items-center justify-center text-center group hover:border-rose-400/40 transition-all duration-500 relative overflow-hidden bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-zinc-950 to-zinc-900">

            {/* Topography Map Scan Grid */}
            <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-700">
              <div
                className="w-[200%] h-[200%] animate-map-grid"
                style={{
                  backgroundImage: "linear-gradient(rgba(251,113,133,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(251,113,133,0.3) 1px, transparent 1px)",
                  backgroundSize: "40px 40px"
                }}
              />
            </div>

            {/* Scanning line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-rose-400/50 shadow-[0_0_15px_rgba(251,113,133,0.5)] -translate-y-full group-hover:translate-y-[200px] transition-transform duration-[3s] ease-linear repeat-infinite pointer-events-none opacity-0 group-hover:opacity-100" />

            {/* Content */}
            <div className="text-5xl font-bold border border-rose-400/20 bg-rose-400/5 text-rose-400 w-20 h-20 rounded-2xl flex items-center justify-center mb-4 tracking-tighter italic z-10 group-hover:bg-rose-400/10 group-hover:scale-110 transition-all duration-500 backdrop-blur-sm shadow-[0_0_30px_rgba(251,113,133,0.15)]">
              GIS
            </div>

            <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-300 font-bold z-10 drop-shadow">
              Spatial Analysis
            </p>
            <p className="text-[9px] text-rose-400/70 mt-2 font-mono z-10 tracking-widest">
              ARCGIS · AUTOCAD
            </p>
          </div>

          {/* ── CARD 4: TECH STACK (Infinite Marquee) ── */}
          <div className="bento-item md:col-span-2 bg-[#0c0a0b] border border-white/5 rounded-[2.5rem] py-8 flex flex-col justify-center overflow-hidden gap-4 group hover:border-white/10 transition-colors relative">

            <div className="px-8 flex justify-between items-center mb-2">
              <h4 className="font-bold text-sm tracking-widest uppercase font-mono text-zinc-500 group-hover:text-rose-400 transition-colors">
                Toolkit & Software
              </h4>
              <div className="w-2 h-2 rounded-full bg-zinc-800 group-hover:bg-rose-400 transition-colors animate-pulse" />
            </div>

            {/* Left-sliding marquee */}
            <div className="relative flex overflow-x-hidden no-scrollbar w-full mask-image-fade">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-3 w-max">
                {/* Safe concatenation without mutation for infinite scroll */}
                {TOOLS.concat(TOOLS).map((tool, i) => (
                  <span
                    key={`top-${tool}-${i}`}
                    className="px-5 py-2.5 bg-zinc-900 rounded-2xl text-[11px] uppercase tracking-widest border border-white/5 font-mono text-zinc-400 hover:bg-zinc-800 hover:text-rose-300 transition-colors cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Right-sliding (reverse) marquee — slightly slower */}
            <div className="relative flex overflow-x-hidden no-scrollbar w-full mask-image-fade mt-1">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-3 w-max" style={{ animationDirection: "reverse", animationDuration: "35s" }}>
                {/* Create a fresh reversed array map without mutating original TOOLS */}
                {[...TOOLS].reverse().concat([...TOOLS].reverse()).map((tool, i) => (
                  <span
                    key={`bot-${tool}-${i}`}
                    className="px-5 py-2.5 bg-zinc-900/50 backdrop-blur-sm rounded-2xl text-[11px] uppercase tracking-widest border border-white/5 font-mono text-zinc-500 hover:bg-zinc-800 hover:text-white transition-colors cursor-default"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Global card mask to seamlessly fade the marquee edges */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#0c0a0b] via-transparent to-[#0c0a0b] w-full" style={{ backgroundSize: "100% 100%" }} />
          </div>

        </div>
      </section>

      {/* ── SECTION 4: ABOUT ME ───────────────────────────────────────────── */}
      <section id="profile" className="about-section py-32 px-6 border-t border-white/5 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="about-item mb-14">
            <span className="text-rose-400 font-mono text-xs uppercase tracking-widest">The Person</span>
            <h2 className="text-5xl font-bold mt-2 tracking-tight">About Me</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left: Avatar + Stats */}
            <div className="about-item space-y-8">
              {/* Avatar */}
              <div className="relative w-fit">
                {/* Glow ring */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-rose-400/40 via-pink-400/20 to-transparent blur-2xl" />
                <div className="relative w-72 h-96 rounded-3xl bg-gradient-to-b from-zinc-800/30 to-[#0f0d0e] border border-white/10 overflow-hidden">
                  {/* Real photo with gradient mask — no ugly cutout */}
                  <Image
                    src="/avatar.jpeg"
                    alt="Aziizah Qurrotu' Ainii"
                    fill
                    className="object-cover object-top"
                    priority
                    style={{
                      maskImage: "radial-gradient(ellipse 95% 90% at 50% 10%, black 40%, transparent 85%)",
                      WebkitMaskImage: "radial-gradient(ellipse 95% 90% at 50% 10%, black 40%, transparent 85%)",
                    }}
                  />
                  {/* Bottom fade to blend with site bg */}
                  <div className="absolute bottom-0 left-0 w-full h-28 bg-gradient-to-t from-[#0f0d0e] to-transparent z-10" />
                  {/* Decorative corner elements */}
                  <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-rose-400 animate-pulse z-20" />
                  <div className="absolute bottom-4 left-4 text-[10px] font-mono text-zinc-400 uppercase tracking-widest z-20 bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">Env. Engineer · HSE</div>
                </div>
                {/* Status badge */}
                <div className="absolute -bottom-4 -right-4 z-30 bg-rose-400 text-white px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wide flex items-center gap-2 shadow-lg shadow-rose-400/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Open to Work
                </div>
              </div>

              {/* Stats */}
              <div className="stats-row flex gap-8 mt-8 pt-4">
                {STATS.map((stat, i) => (
                  <div key={stat.display} className="stat-item text-center">
                    <div className="text-3xl font-bold text-rose-300 stat-number">{stat.display}</div>
                    <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-1 leading-tight max-w-[80px]">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Bio + Skills */}
            <div className="about-item space-y-8">
              <div className="space-y-5 text-zinc-400 leading-relaxed">
                <p className="text-lg">
                  I am <span className="text-white font-medium">Aziizah Qurrotu' Ainii</span>, an Environmental Engineering
                  graduate from <span className="text-white font-medium">Institut Teknologi Sepuluh Nopember (ITS)</span> with a GPA of 3.44.
                </p>
                <p>
                  I specialize in occupational health & safety (K3), environmental management, and integrated systems
                  (ISO 14001, ISO 45001). My experience spans HSSE internships at PT Pelindo Terminal Petikemas and
                  PT WIKA-WEGE KSO, environmental surveys for BAPPEDA Jombang, and logistics operations at PT Prolindo
                  Aditya Prima — a Pertamina vendor.
                </p>
                <p>
                  Skilled in <span className="text-rose-300 font-medium">hazard identification, risk assessment, and compliance monitoring</span>,
                  I'm committed to advancing workplace safety, environmental sustainability, and operational excellence through
                  data-driven solutions.
                </p>
              </div>

              {/* Social links */}
              <div className="flex gap-4 flex-wrap">
                {[
                  { label: "LinkedIn", href: "https://linkedin.com/in/aziizahainii", icon: "in" },
                  { label: "Email", href: "mailto:aziizahqurrotu123@gmail.com", icon: "@" },
                  { label: "Phone", href: "tel:+6287856779001", icon: "↗" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith('http') ? '_blank' : undefined}
                    rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 border border-white/5 rounded-full text-sm font-medium hover:border-rose-400/40 hover:text-rose-300 transition-all duration-300"
                  >
                    <span className="font-mono text-rose-400">{link.icon}</span>
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── FOOTER / CONTACT ─────────────────────────────────────────────── */}
      <footer id="contact" className="py-28 border-t border-white/5 bg-black relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-rose-500/5 blur-[100px] pointer-events-none" />

        <div className="footer-content max-w-4xl mx-auto px-6 text-center relative z-10">
          <span className="text-rose-400 font-mono text-xs uppercase tracking-widest block mb-6">Let's Connect</span>
          <h3 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Ready to create <span className="italic text-rose-300">something meaningful?</span>
          </h3>
          <p className="text-zinc-500 text-base mb-10 max-w-md mx-auto leading-relaxed">
            Open to HSE, environmental management, and sustainability roles. Let's create meaningful impact together.
          </p>

          <div className="flex justify-center gap-4 flex-wrap mb-14">
            <a
              href="mailto:aziizahqurrotu123@gmail.com"
              className="px-8 py-4 bg-rose-400 text-white rounded-full font-bold uppercase text-xs tracking-widest hover:bg-rose-300 transition-all duration-300 hover:scale-105 inline-block"
            >
              aziizahqurrotu123@gmail.com
            </a>
            <a
              href="https://linkedin.com/in/aziizahainii"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-white/15 rounded-full font-bold uppercase text-xs tracking-widest hover:border-rose-400/40 hover:text-rose-300 transition-all duration-300"
            >
              LinkedIn Profile
            </a>
          </div>

          {/* Social icons row */}
          <div className="flex justify-center gap-6 mb-12">
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/aziizahainii" },
              { label: "(+62) 878-5677-9001", href: "tel:+6287856779001" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="text-[11px] text-zinc-600 uppercase tracking-widest font-mono hover:text-rose-300 transition-colors duration-300"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="border-t border-white/5 pt-8">
            <p className="text-zinc-700 text-[10px] tracking-[0.6em] uppercase">
              Sustainability × Technology © 2026
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}