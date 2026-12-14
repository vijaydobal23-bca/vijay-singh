import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { profileData } from "../data/portfolioData";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Footer = () => {
  const footerRef = useRef(null);

  useGSAP(
    () => {
      const titleSplit = SplitText.create(".footer-cta-title", {
        type: "words",
      });

      gsap.from(titleSplit.words, {
        y: 70,
        opacity: 0,
        stagger: 0.08,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 80%",
        },
      });

      return () => {
        titleSplit.revert();
      };
    },
    { scope: footerRef }
  );

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="relative w-full bg-gradient-to-b from-[#4A1A7D] via-[#2B0C4B] to-[#140624] text-white pt-20 pb-12 px-4 sm:px-8 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <div className="rounded-3xl bg-[#190730]/75 border border-purple-300/20 p-8 sm:p-14">
          <span className="inline-block text-xs sm:text-sm uppercase tracking-[0.22em] text-[#D8B4FE] font-semibold mb-4">
            Available for Internships &amp; Full-Stack / GenAI Roles
          </span>

          <h2 className="footer-cta-title font-antonio text-5xl sm:text-7xl md:text-8xl uppercase leading-[0.95] tracking-tight text-purple-50 overflow-hidden">
            Let&apos;s Build Scalable Systems &amp; AI Products
          </h2>

          <p className="mt-6 max-w-2xl text-sm sm:text-base text-purple-100/75 leading-relaxed">
            {profileData.name} — {profileData.role}. {profileData.degree} (CGPA:{" "}
            {profileData.cgpa}), based in {profileData.location}.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://zarvis-tawny.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-[#903ED6] text-white font-semibold text-sm hover:bg-[#A352E8] hover:scale-105 transition-all"
            >
              Launch Zarvis AI ↗
            </a>
            <a
              href="https://altco-xzbl.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-purple-200/10 text-purple-50 border border-purple-300/25 font-semibold text-sm hover:bg-purple-200/20 transition-colors"
            >
              Visit AltCo Store ↗
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="ml-auto px-5 py-3 rounded-full bg-white/[0.06] text-purple-100 border border-purple-300/20 text-sm font-medium hover:border-[#C084FC] hover:text-[#D8B4FE] transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-purple-200/60">
          <p>
            © {new Date().getFullYear()} {profileData.name} · MERN Stack &amp;
            Generative AI Developer
          </p>
          <p>{profileData.location}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
