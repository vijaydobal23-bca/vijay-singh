import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  certificationsData,
  educationData,
  experienceData,
} from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

const ExperienceEducation = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      gsap.from(".timeline-progress", {
        scaleY: 0,
        transformOrigin: "top center",
        ease: "none",
        scrollTrigger: {
          trigger: ".timeline-track",
          start: "top 75%",
          end: "bottom 65%",
          scrub: true,
        },
      });

      gsap.utils.toArray(".exp-card").forEach((card, index) => {
        gsap.from(card, {
          y: 50,
          x: index % 2 === 0 ? -24 : 24,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
          },
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-transparent text-white py-24 sm:py-32 px-4 sm:px-8 overflow-hidden"
      aria-label="Experience, Education, and Certifications"
    >
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-16">
          <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.22em] text-[#faeade]/90 font-semibold mb-3">
            Journey &amp; Credentials
          </span>
          <h2 className="font-antonio text-5xl sm:text-7xl md:text-8xl uppercase leading-[0.95] tracking-tight text-white">
            Experience &amp; Education
          </h2>
        </div>

        {/* Timeline Grid */}
        <div className="timeline-track relative pl-6 sm:pl-10 space-y-10">
          {/* Background vertical line */}
          <div
            className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-white/25"
            aria-hidden="true"
          />
          {/* Animated scrubbed progress line */}
          <div
            className="timeline-progress absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#FF8C42] via-[#faeade] to-white"
            aria-hidden="true"
          />

          {/* Experience */}
          {experienceData.map((exp) => (
            <article
              key={`${exp.company}-${exp.role}`}
              className="exp-card relative rounded-3xl bg-black/20 backdrop-blur-xl border border-white/20 p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_20px_50px_rgba(26,8,5,0.35)]"
            >
              <span
                className="absolute -left-[22px] sm:-left-[34px] top-8 h-4 w-4 rounded-full bg-white ring-4 ring-[#C22A1A]/75"
                aria-hidden="true"
              />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#FF8C42] font-semibold">
                    Work Experience · {exp.project}
                  </span>
                  <h3 className="font-antonio text-3xl sm:text-4xl uppercase text-[#faeade] mt-1">
                    {exp.role} — {exp.company}
                  </h3>
                </div>
                <span className="self-start sm:self-auto text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full bg-[#FF8C42]/20 text-[#faeade] border border-[#FF8C42]/45">
                  {exp.duration}
                </span>
              </div>

              <ul className="space-y-3">
                {exp.bullets.map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-white/85 leading-relaxed"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#FF8C42] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {/* Education & Certifications Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {educationData.map((edu) => (
              <article
                key={edu.degree}
                className="exp-card relative rounded-3xl bg-black/20 backdrop-blur-xl border border-white/20 p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_20px_50px_rgba(26,8,5,0.35)] flex flex-col justify-between"
              >
                <span
                  className="absolute -left-[22px] sm:-left-[34px] top-8 h-4 w-4 rounded-full bg-white ring-4 ring-[#C22A1A]/75"
                  aria-hidden="true"
                />
                <div>
                  <span className="text-xs uppercase tracking-widest text-[#FF8C42] font-semibold">
                    Education
                  </span>
                  <h3 className="font-antonio text-3xl sm:text-4xl uppercase text-[#faeade] mt-2">
                    {edu.degree}
                  </h3>
                  <p className="text-base text-white/85 mt-2">
                    {edu.institution}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm text-white/75">{edu.period}</span>
                  <span className="px-3.5 py-1.5 rounded-full bg-white/15 text-[#faeade] text-sm font-semibold border border-white/25">
                    {edu.score}
                  </span>
                </div>
              </article>
            ))}

            <article className="exp-card relative rounded-3xl bg-black/20 backdrop-blur-xl border border-white/20 p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_20px_50px_rgba(26,8,5,0.35)]">
              <span
                className="lg:hidden absolute -left-[22px] sm:-left-[34px] top-8 h-4 w-4 rounded-full bg-white ring-4 ring-[#C22A1A]/75"
                aria-hidden="true"
              />
              <span className="text-xs uppercase tracking-widest text-[#FF8C42] font-semibold">
                Certifications &amp; Training
              </span>
              <div className="mt-4 space-y-5">
                {certificationsData.map((cert) => (
                  <div
                    key={cert.title}
                    className="rounded-2xl bg-black/20 border border-white/15 p-4"
                  >
                    <h3 className="font-semibold text-base sm:text-lg text-[#faeade]">
                      {cert.title}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-[#FF8C42] mt-1">
                      {cert.issuer}
                    </p>
                    <p className="text-sm text-white/80 mt-1.5">{cert.detail}</p>
                  </div>
                ))}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceEducation;
