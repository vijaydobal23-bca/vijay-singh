import React, { useRef } from "react";
import TextRevel from "./TextRevel";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(SplitText);

const Hero = () => {
  const Heading1Ref = useRef(null);
  const Heading2Ref = useRef(null);
  const Heading3Ref = useRef(null);
  const Heading4Ref = useRef(null);
  const textRef = useRef(null);
  const bottomTextRef = useRef(null);

  const imageRef = useRef(null);
  const heroSectionRef = useRef(null);

  useGSAP(() => {
    const splitedHeading1 = new SplitText(Heading1Ref.current, { type: "chars" });
    const splitedHeading2 = new SplitText(Heading2Ref.current, { type: "words" });
    const splitedHeading3 = new SplitText(Heading3Ref.current, { type: "lines" });
    const splittedHeading4 = new SplitText(Heading4Ref.current, { type: "lines" });
    const splitedText = new SplitText(textRef.current, { type: "words" });

    const bottomItems = bottomTextRef.current.querySelectorAll(".bottom-num, .bottom-label");
    const bottomSplits = [];
    const bottomChars = [];

    bottomItems.forEach((el) => {
      const split = new SplitText(el, { type: "chars" });
      bottomSplits.push(split);
      bottomChars.push(...split.chars);
    });

    const heroTl = gsap.timeline();

    heroTl
      .from(imageRef.current, {
        duration: 1.2,
        y: 200,
        ease: "power3.out",
        rotate: -15,
        scale:0.9
      }, 0)
      .from(splitedHeading1.chars, {
        opacity: 0,
        y: 40,
        stagger: { each: 0.05, from: "start" },
        duration: 0.8,
        ease: "expo.inOut",
      }, 0.3) // runs with image
      .from(splitedHeading2.words, {
        opacity: 0,
        y: 80,
        stagger: { each: 0.1, from: "start" },
        duration: 1,
        ease: "power2.out",
      }, 0.3) // runs with image
      .from(splitedHeading3.lines, {
        opacity: 0,
        y: 60,
        rotate:-15,
        duration: 1.5,
        ease: "expo.inOut",
      }, "-0.3").from(splittedHeading4.lines,{
         opacity: 0,
        y: 60,
        rotate:-15,
        duration: 1.5,
        ease: "expo.inOut",

      },"0.3") // parallel with heading1
      .from(splitedText.words, {
        opacity: 0,
        y: 60,
        stagger: { each: 0.1, from: "start" },
        duration: 0.5,
        ease: "power2.out",
      }, "-=0.5")
      .from(bottomChars, {
        opacity: 0,
        y: 40,
        stagger: { each: 0.04, from: "start" },
        duration: 0.85,
        ease: "expo.inOut",
      }, 0.8);

    return () => {
      splitedHeading1.revert();
      splitedHeading2.revert();
      splitedHeading3.revert();
      splittedHeading4.revert();
      splitedText.revert();
      bottomSplits.forEach((split) => split.revert());
    };
  });
  
  const handleMouseMove = (e) => {
    const rect = heroSectionRef.current.getBoundingClientRect();
    const xOffset = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const yOffset = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    const textTargets = [
      Heading1Ref.current,
      Heading2Ref.current,
      Heading3Ref.current,
      textRef.current,
      bottomTextRef.current,
    ].filter(Boolean);

    // Each element moves with slightly different intensity for depth
    const intensities = [
      { x: 15, y: 10 },  // h2 "Hey, I'm a" — subtle
      { x: 25, y: 18 },  // h1 "MERN ENGINEER" — strongest, it's the hero
      { x: 18, y: 12 },  // h3 "Great products..." — medium
      { x: 12, y: 8 },   // p description — subtle
      { x: 10, y: 6 },   // bottom text — lightest
    ];

    textTargets.forEach((el, i) => {
      const { x, y } = intensities[i] || { x: 10, y: 6 };
      gsap.to(el, {
        x: xOffset * x,
        y: yOffset * y,
        duration: 0.6,
        ease: "power2.out",
        overwrite: "auto",
      });
    });
  };

  // Spring back to original position when mouse leaves
  const handleMouseLeave = () => {
    const textTargets = [
      Heading1Ref.current,
      Heading2Ref.current,
      Heading3Ref.current,
      textRef.current,
      bottomTextRef.current,
    ].filter(Boolean);

    textTargets.forEach((el) => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.8,
        ease: "elastic.out(1, 0.5)",
        overwrite: "auto",
      });
    });
  };

  return (
    <section
      id="hero"
      ref={heroSectionRef}
      className="h-[100svh] min-h-[600px] md:h-screen md:min-h-0 w-full hero-section relative overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Vijay Singh — MERN Stack Developer Hero Section"
      itemScope
      itemType="https://schema.org/Person"
    >
      <div className="hero-img h-full w-full flex items-end justify-center overflow-hidden">
        <img
          ref={imageRef}
          src="/hero-img.png"
          alt="Vijay Singh — MERN Stack Developer and Full-Stack Engineer from Haldwani, Uttarakhand"
          className="w-[175vw] sm:w-[130vw] max-w-none md:w-[85vw] lg:w-[80vw] xl:w-[75vw] md:max-w-350 object-contain object-bottom"
          loading="eager"
          fetchPriority="high"
          itemProp="image"
        />
      </div>

      <div className="text-section absolute h-full w-full top-0 flex flex-col justify-between px-5 py-7 md:px-[3vw] md:py-[3vw] text-white">
        <div className="upper-text flex flex-col md:flex-row w-full md:h-[80%] items-start md:items-center justify-start md:justify-between gap-5 md:gap-0 pt-4 md:pt-0">
          <div className="upper-left flex flex-col items-start justify-center text-left">
            <h2 ref={Heading1Ref} className="text-sm sm:text-base md:text-[1.4vw] font-medium text-white overflow-hidden"><span itemProp="name">Hey, I'm a</span></h2>
            <h1 ref={Heading2Ref} className="text-5xl sm:text-6xl md:text-[6vw] font-bold tracking-tighter leading-none text-white overflow-hidden">
              <span className="inline-block overflow-hidden" itemProp="jobTitle"> MERN</span>
              <br />
              <span className="inline-block overflow-hidden">ENGINEER</span>
            </h1>
          </div>

          <div className="upper-right w-full md:w-[30%] flex flex-col items-start justify-center text-left">
            <h3  className="text-lg sm:text-xl md:text-[1.6vw] font-semibold leading-tight text-white overflow-hidden uppercase">
              <span ref={Heading3Ref} className="inline-block overflow-hidden">Great products start</span>
              <br />
              <span ref={Heading4Ref} className="inline-block overflow-hidden">with solid systems.</span>
            </h3>
            <p ref={textRef} className="text-xs sm:text-sm md:text-[1vw] mt-2 md:mt-[0.7vw] text-white/70 leading-snug overflow-hidden" itemProp="description">
               Born to be a Developer.
            </p>
          </div>
        </div>

        <div ref={bottomTextRef} className="bottom-text grid grid-cols-2 gap-y-3 gap-x-4 md:flex w-full md:justify-between md:items-end">
          {[
            { num: "#01", label: "Frontend" },
            { num: "#02", label: "Backend" },
            { num: "#03", label: "Generative AI" },
            { num: "#04", label: "Devops" },
          ].map((item) => (
            <div key={item.num} className="flex flex-col text-left">
              <span className="bottom-num text-xs sm:text-sm md:text-[1.1vw] font-bold text-white overflow-hidden inline-block">{item.num}</span>
              <span className="bottom-label text-[11px] sm:text-xs md:text-[1vw] text-white/80 overflow-hidden inline-block">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;