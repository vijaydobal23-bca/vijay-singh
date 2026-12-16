import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { projectsData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Projects = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".projects-bg-veil",
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            end: "top 20%",
            scrub: 1,
          },
        }
      );

      const headingSplit = SplitText.create(".projects-title", {
        type: "chars",
      });

      gsap.from(headingSplit.chars, {
        y: 60,
        opacity: 0,
        stagger: 0.035,
        duration: 0.75,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".projects-header",
          start: "top 82%",
        },
      });

      const cardsContainer = containerRef.current.querySelector(
        ".projects-cards-stack"
      );
      const cardPins = gsap.utils.toArray(".project-card-pin");

      cardPins.forEach((cardPin, index) => {
        const card = cardPin.querySelector(".project-card");
        const nodes = cardPin.querySelectorAll(".arch-node");
        if (nodes.length) {
          gsap.from(nodes, {
            y: 16,
            opacity: 0,
            stagger: 0.08,
            duration: 0.45,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cardPin,
              start: "top 75%",
            },
          });
        }

        if (index === cardPins.length - 1) return;

        ScrollTrigger.create({
          trigger: cardPin,
          start: () => `top ${56 + index * 18}px`,
          endTrigger: cardsContainer,
          end: () => `bottom ${56 + index * 18 + cardPin.offsetHeight}px`,
          pin: true,
          pinSpacing: false,
          invalidateOnRefresh: true,
        });

        gsap.to(card, {
          scale: 0.86,
          opacity: 0.25,
          ease: "none",
          scrollTrigger: {
            trigger: cardPins[index + 1],
            start: "top 78%",
            end: "top 38%",
            scrub: true,
          },
        });
      });

      ScrollTrigger.refresh();

      return () => {
        headingSplit.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      id="projects"
      ref={containerRef}
      className="relative w-full bg-transparent text-white py-24 sm:py-32 px-4 sm:px-8 overflow-x-clip"
      aria-label="Featured Engineering Projects"
    >
      {/* Smooth scroll fade from previous section's #0B0414 into the home radial background */}
      <div
        className="projects-bg-veil pointer-events-none absolute inset-0 bg-[#0B0414] z-0"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="projects-header flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.22em] text-white/90 font-semibold mb-3">
              Selected Work
            </span>
            <h2 className="projects-title font-antonio text-5xl sm:text-7xl md:text-8xl uppercase leading-[0.95] tracking-tight text-white overflow-hidden">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-white/85 leading-relaxed">
            Production-grade distributed banking microservices, autonomous RAG
            AI assistants, and hardened full-stack MERN commerce platforms.
          </p>
        </div>

        {/* Project Cards */}
        <div className="projects-cards-stack space-y-24 sm:space-y-36 pb-12">
          {projectsData.map((project, idx) => (
            <div
              key={project.num}
              style={{ zIndex: idx + 1 }}
              className="project-card-pin relative"
            >
              <article
                className="project-card will-change-transform lg:min-h-[580px] flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#8D3CD4]/85 via-[#6E26AB]/85 to-[#4E187F]/90 backdrop-blur-2xl border border-purple-200/35 p-6 sm:p-10 overflow-hidden"
              >
              {/* Subtle corner glow */}
              <div
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl opacity-20"
                style={{ backgroundColor: project.accent }}
                aria-hidden="true"
              />

              {/* Top Row */}
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                <div className="flex flex-wrap items-center gap-4">
                  <span
                    className="font-antonio text-3xl sm:text-4xl px-3.5 py-1 rounded-xl border"
                    style={{
                      color: project.accent,
                      borderColor: `${project.accent}44`,
                      backgroundColor: `${project.accent}14`,
                    }}
                  >
                    {project.num}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-antonio text-3xl sm:text-5xl uppercase tracking-tight text-[#faeade]">
                        {project.title}
                      </h3>
                      <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-white/80 border border-white/10">
                        {project.tag}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-white/70 mt-1">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full text-sm font-semibold bg-white text-[#2E0B52] hover:bg-purple-100 shadow-[0_6px_24px_rgba(18,4,34,0.28)] transition-all hover:scale-105"
                  >
                    <span>Live Demo · {project.liveLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2 rounded-full text-xs uppercase tracking-wider text-white/75 bg-white/[0.06] border border-white/15">
                    5 Microservices · AWS EKS
                  </span>
                )}
              </div>

              {/* Interactive System Flow + Key Metrics */}
              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
                <div className="lg:col-span-7 space-y-6">
                  {/* Architecture Flow */}
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/50 mb-3">
                      System Architecture Flow
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.architectureFlow.map((step, i) => (
                        <React.Fragment key={step}>
                          <span className="arch-node text-xs sm:text-sm px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-[#faeade] font-medium">
                            {step}
                          </span>
                          {i < project.architectureFlow.length - 1 && (
                            <span
                              className="text-xs font-bold"
                              style={{ color: project.accent }}
                              aria-hidden="true"
                            >
                              →
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Bullet Highlights */}
                  <ul className="space-y-3">
                    {project.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-3 text-sm sm:text-[15px] text-white/80 leading-relaxed"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: project.accent }}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Column: Metrics & Tech Stack */}
                <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                  <div className="grid grid-cols-2 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl bg-black/15 border border-white/20 p-4"
                      >
                        <div className="text-[11px] uppercase tracking-wider text-white/70">
                          {metric.label}
                        </div>
                        <div className="mt-1 text-sm sm:text-base font-semibold text-white">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/70 mb-3">
                      Technologies Used
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2.5 py-1 rounded-md bg-black/15 text-white border border-white/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
