import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  marqueeSkills,
  profileData,
  skillCategories,
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger, SplitText);

const filterTabs = [
  { id: "all", label: "All Domains" },
  { id: "frontend-3d", label: "Frontend & 3D" },
  { id: "backend-security", label: "Backend & Security" },
  { id: "devops-cloud", label: "DevOps & Cloud" },
  { id: "genai-dsa", label: "GenAI & DSA" },
];

const TechMatrix = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredCategories =
    activeFilter === "all"
      ? skillCategories
      : skillCategories.filter((cat) => cat.group === activeFilter);

  useGSAP(
    () => {
      const headlineSplit = SplitText.create(".matrix-headline", {
        type: "lines, chars",
        linesClass: "matrix-line",
      });

      gsap.set(headlineSplit.chars, {
        yPercent: 110,
        opacity: 0,
      });

      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".matrix-intro-pin",
          start: "top top",
          end: "+=1400",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      introTl
        .to(headlineSplit.chars, {
          yPercent: 0,
          opacity: 1,
          stagger: 0.03,
          duration: 0.35,
          ease: "power3.out",
        })
        .to(
          ".matrix-scroll-line",
          {
            scaleX: 1,
            duration: Math.max(headlineSplit.chars.length * 0.03 + 0.35, 0.8),
            ease: "none",
          },
          0
        )
        .from(
          ".matrix-summary-box",
          {
            y: 30,
            opacity: 0,
            duration: 0.55,
            ease: "power2.out",
          },
          "-=0.35"
        )
        .from(
          ".matrix-stat-card",
          {
            y: 36,
            opacity: 0,
            stagger: 0.12,
            duration: 0.5,
            ease: "power2.out",
          },
          "-=0.25"
        );

      // Animated stat counters
      const statEls = gsap.utils.toArray(".stat-number");
      statEls.forEach((el) => {
        const target = parseFloat(el.dataset.target || "0");
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const suffix = el.dataset.suffix || "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".matrix-intro-pin",
            start: "top 40%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      // Infinite horizontal marquee
      gsap.to(".marquee-track-forward", {
        xPercent: -50,
        repeat: -1,
        duration: 28,
        ease: "none",
      });

      gsap.fromTo(
        ".marquee-track-reverse",
        { xPercent: -50 },
        {
          xPercent: 0,
          repeat: -1,
          duration: 32,
          ease: "none",
        }
      );

      return () => {
        headlineSplit.revert();
      };
    },
    { scope: sectionRef }
  );

  // Scroll-triggered one-by-one card rise animation
  useGSAP(
    () => {
      const cards = gsap.utils.toArray(".skill-domain-card");
      if (!cards.length) return;

      const cols =
        typeof window !== "undefined"
          ? window.innerWidth >= 1280
            ? 4
            : window.innerWidth >= 768
              ? 2
              : 1
          : 1;

      cards.forEach((card, idx) => {
        const colStep = cols > 1 ? (idx % cols) * 5 : 0;
        const startPct = 95 - colStep;
        const endPct = 72 - colStep;

        gsap.fromTo(
          card,
          {
            y: 90,
            opacity: 0,
            scale: 0.94,
            rotateX: 8,
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: `top ${startPct}%`,
              end: `top ${endPct}%`,
              scrub: 0.9,
            },
          }
        );
      });

      ScrollTrigger.refresh();
    },
    { scope: gridRef, dependencies: [activeFilter], revertOnUpdate: true }
  );

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const handleCardMouseEnter = (e) => {
    const card = e.currentTarget;
    if (card.dataset.flipping === "1") return;
    card.dataset.flipping = "1";
    gsap.fromTo(
      card,
      { rotateY: 0 },
      {
        rotateY: 360,
        duration: 1.5,
        ease: "power2.inOut",
        overwrite: "auto",
        onComplete: () => {
          delete card.dataset.flipping;
        },
      }
    );
  };

  return (
    <section
      id="tech-stack"
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-[#903ED6] via-[#190829] via-[18%] to-[#0B0414] text-white pb-24 sm:pb-32 overflow-x-clip"
      aria-label="Full Technical Stack and Engineering Metrics"
    >
      {/* Subtle ambient violet glow behind cards */}
      <div
        className="pointer-events-none absolute left-1/2 bottom-24 -translate-x-1/2 h-[420px] w-[75vw] rounded-full bg-[#903ED6]/15 blur-[140px]"
        aria-hidden="true"
      />

      {/* Pinned Intro Stage: stops page & animates headline line-by-line on scroll */}
      <div className="matrix-intro-pin min-h-screen w-full flex flex-col justify-center py-16 sm:py-24">
        <div className="relative z-10 mx-auto max-w-7xl w-full px-4 sm:px-8">
          {/* Header & Professional Summary */}
          <div className="matrix-header grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.22em] text-[#faeade]/90 font-semibold mb-3">
                Engineering Arsenal
              </span>
              <h2 className="matrix-headline overflow-hidden font-antonio text-5xl sm:text-7xl md:text-8xl uppercase leading-[0.98] tracking-tight text-white">
                Full-Stack, Distributed &amp; AI Systems
              </h2>
              <div className="mt-5 h-[2px] w-full max-w-md bg-white/15 overflow-hidden rounded-full">
                <div className="matrix-scroll-line h-full w-full bg-gradient-to-r from-[#D8B4FE] via-[#903ED6] to-[#faeade] origin-left scale-x-0" />
              </div>
            </div>

            <div className="lg:col-span-5 matrix-summary-box">
              <p className="text-sm sm:text-base text-purple-100/85 leading-relaxed">
                {profileData.summary}
              </p>
            </div>
          </div>

          {/* Animated Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {profileData.highlights.map((stat) => (
              <div
                key={stat.label}
                className="matrix-stat-card rounded-2xl bg-[#160726]/70 backdrop-blur-md border border-purple-300/15 p-5 sm:p-6 hover:border-[#903ED6] transition-colors"
              >
                <div
                  className="stat-number font-antonio text-4xl sm:text-5xl text-[#D8B4FE] tracking-tight"
                  data-target={stat.value}
                  data-decimals={stat.decimals}
                  data-suffix={stat.suffix}
                >
                  0{stat.suffix}
                </div>
                <p className="mt-2 text-xs sm:text-sm uppercase tracking-wider text-purple-100/75 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dual Marquee */}
      <div className="relative z-10 my-10 space-y-3 select-none overflow-hidden">
        <div className="flex w-max marquee-track-forward gap-3">
          {[...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
            <span
              key={`f-${idx}`}
              className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm font-medium tracking-wide text-white whitespace-nowrap"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="flex w-max marquee-track-reverse gap-3">
          {[...marqueeSkills.slice().reverse(), ...marqueeSkills.slice().reverse()].map(
            (skill, idx) => (
              <span
                key={`r-${idx}`}
                className="px-4 py-2 rounded-full bg-[#903ED6]/25 border border-[#903ED6]/55 text-xs sm:text-sm font-medium tracking-wide text-purple-200 whitespace-nowrap"
              >
                {skill}
              </span>
            )
          )}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 mt-14">
        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#903ED6] text-white font-semibold shadow-[0_6px_24px_rgba(144,62,214,0.45)] border border-white/25"
                    : "bg-white/[0.06] text-purple-100/80 border border-purple-300/15 hover:bg-[#903ED6]/25 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Domain Cards Grid */}
        <div
          ref={gridRef}
          style={{ perspective: "1400px" }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 auto-rows-fr gap-5"
        >
          {filteredCategories.map((category, idx) => (
            <article
              key={category.id}
              onMouseEnter={handleCardMouseEnter}
              onMouseMove={handleCardMouseMove}
              className="skill-domain-card h-full min-h-[290px] group relative rounded-2xl bg-gradient-to-br from-[#8435C9] via-[#6B26AB] to-[#4F1A82] border border-purple-200/25 p-6 flex flex-col justify-between overflow-hidden shadow-[inset_0_1px_0_rgba(243,232,255,0.28),0_22px_50px_rgba(24,6,46,0.55)] hover:border-purple-200/50 hover:shadow-[inset_0_1px_0_rgba(243,232,255,0.4),0_24px_60px_rgba(144,62,214,0.42)] transition-[border-color,box-shadow] duration-300"
            >
              {/* Tactile SVG grain texture */}
              <div
                className="premium-card-grain pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
                aria-hidden="true"
              />
              {/* Subtle micro-dot grid texture */}
              <div
                className="premium-card-dots pointer-events-none absolute inset-0 opacity-30"
                aria-hidden="true"
              />
              {/* Interactive cursor spotlight sheen */}
              <div
                className="premium-card-spotlight pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              />
              {/* Top metallic accent hairline */}
              <div
                className="pointer-events-none absolute top-0 left-6 right-6 h-[1.5px] opacity-85"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, #C084FC, transparent)",
                }}
                aria-hidden="true"
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3 mb-5 pb-4 border-b border-purple-300/15">
                  <div>
                    <span className="block font-antonio text-xs tracking-[0.22em] uppercase mb-1 text-[#C084FC]">
                      0{idx + 1} // Domain
                    </span>
                    <h3 className="font-antonio text-2xl sm:text-3xl tracking-wide uppercase text-purple-50">
                      {category.title}
                    </h3>
                  </div>
                  <span className="mt-1 h-2.5 w-2.5 rounded-full shrink-0 bg-[#C084FC] ring-4 ring-purple-400/20" />
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs px-2.5 py-1 rounded-md bg-black/20 text-white border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] group-hover:bg-black/30 group-hover:border-white/30 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechMatrix;
