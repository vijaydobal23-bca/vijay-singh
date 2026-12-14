import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const MessageSection = () => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const firstMsgSplit = SplitText.create(".first-message", {
        type: "words",
      });

      const secMsgSplit = SplitText.create(".second-message", {
        type: "words",
      });

      const paragraphSplit = SplitText.create(".message-content p", {
        type: "words, lines",
        linesClass: "paragraph-line",
      });

      gsap.to(firstMsgSplit.words, {
        color: "#faeade",
        ease: "power1.in",
        stagger: 0.5,
        scrollTrigger: {
          trigger: ".message-content",
          start: "top center",
          end: "30% center",
          scrub: 2,
        },
      });

      gsap.to(secMsgSplit.words, {
        color: "#faeade",
        ease: "power1.in",
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".second-message",
          start: "top center",
          end: "bottom center",
          scrub: 2,
        },
      });

      const revealTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".msg-text-scroll",
          start: "top 60%",
          end: "top 30%",
          scrub: true,
        },
      });

      revealTl.to(".msg-text-scroll", {
        duration: 1,
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        ease: "circ.inOut",
      });

      const paragraphTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".message-content p",
          start: "top 80%",
        },
      });

      paragraphTl.from(paragraphSplit.words, {
        yPercent: 300,
        rotate: 3,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
      });

      return () => {
        firstMsgSplit.revert();
        secMsgSplit.revert();
        paragraphSplit.revert();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      id="about"
      ref={containerRef}
      className="message-content min-h-screen w-full bg-[#5A1810] text-[#faeade] overflow-hidden relative flex items-center justify-center"
      aria-label="Engineering philosophy and full-stack focus"
    >
      <div className="container mx-auto flex items-center justify-center py-24 md:py-32 px-4 relative">
        <div className="w-full h-full">
          <div className="msg-wrapper font-antonio flex flex-col items-center justify-center text-center gap-3 md:gap-5 text-5xl sm:text-7xl md:text-8xl lg:text-[7vw] font-bold uppercase tracking-[-0.02em] leading-[0.95]">
            <h2 className="first-message max-w-5xl text-[#faeade]/15">
              TURN RAW IDEAS INTO CODE AND
            </h2>

            <div
              className="msg-text-scroll -rotate-3 border-[4px] border-[#5A1810] shadow-lg my-1"
              style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
            >
              <div className="bg-[#FF8C42] md:pb-4 pb-2 pt-1 px-6 md:px-8">
                <span className="block text-[#5A1810] leading-none">
                  SCALE UP
                </span>
              </div>
            </div>

            <h2 className="second-message max-w-5xl text-[#faeade]/15">
              your product with solid MERN Architecture
            </h2>
          </div>

          <div className="flex items-center justify-center md:mt-20 mt-10">
            <div className="max-w-lg px-6 flex items-center justify-center overflow-hidden">
              <p className="text-center text-sm sm:text-base md:text-lg text-[#faeade]/80 leading-relaxed">
                From responsive React interfaces to resilient Node.js backends,
                Generative AI, and DevOps — I engineer full-stack web products
                built to perform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MessageSection;
