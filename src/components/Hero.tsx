"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plane, X, ArrowDown } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleLinesRef = useRef<(HTMLSpanElement | null)[]>([]);

  // CTA & Form State
  const [isExpanded, setIsExpanded] = useState(false);
  const ctaRef = useRef<HTMLDivElement>(null);
  const magneticRef = useRef<HTMLDivElement>(null);

  // Stable ref for mousemove listener to avoid re-renders
  const isExpandedRef = useRef(isExpanded);
  useEffect(() => {
    isExpandedRef.current = isExpanded;
  }, [isExpanded]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Initial Intro Animation
      const introTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      introTl
        .from(bgRef.current, {
          scale: 1.2,
          duration: 2.5,
          ease: "expo.out",
        })
        .from(
          titleLinesRef.current,
          {
            y: 100,
            opacity: 0,
            duration: 1.5,
            stagger: 0.1,
          },
          "-=2",
        );

      if (contentRef.current) {
        introTl.from(
          contentRef.current.querySelector(".hero-subtitle"),
          {
            y: 40,
            opacity: 0,
            duration: 1.2,
          },
          "-=1.2",
        );
      }

      introTl.from(
        ".cta-sticky",
        {
          y: 100,
          opacity: 0,
          duration: 1.5,
          ease: "expo.out",
        },
        "-=1",
      );

      // Scroll Storytelling Transition
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      scrollTl
        .to(bgRef.current, {
          scale: 0.85,
          borderRadius: "40px",
          duration: 1,
        })
        // Use fromTo for visibility stability on scroll-up
        .fromTo(
          contentRef.current,
          { y: 0, opacity: 1, scale: 1 },
          { y: -150, opacity: 0, scale: 0.9, duration: 0.8 },
          0,
        )
        .fromTo(
          ".cta-sticky",
          { y: 0, opacity: 1, scale: 1 },
          { y: 50, opacity: 0, scale: 0.8, duration: 0.5 },
          0,
        );

      // Magnetic Effect for CTA
      const moveCTA = (e: MouseEvent) => {
        if (isExpandedRef.current) return;
        const { clientX, clientY } = e;
        const target = magneticRef.current;
        if (!target) return;

        const rect = target.getBoundingClientRect();
        const x = clientX - (rect.left + rect.width / 2);
        const y = clientY - (rect.top + rect.height / 2);

        // Limited pull range
        const distance = Math.sqrt(x * x + y * y);
        if (distance < 250) {
          gsap.to(target, {
            x: x * 0.35,
            y: y * 0.35,
            duration: 0.6,
            ease: "power2.out",
          });
        } else {
          gsap.to(target, {
            x: 0,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          });
        }
      };

      window.addEventListener("mousemove", moveCTA);
      return () => window.removeEventListener("mousemove", moveCTA);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const headline = ["REDEFINING", "GLOBAL IMPACT"];

  return (
    <section
      className="relative h-screen w-screen overflow-hidden"
      ref={sectionRef}
    >
      <div
        className="relative h-full w-full flex items-center bg-primary"
        ref={containerRef}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            className="w-full h-full bg-cover bg-center bg-no-repeat will-change-[transform,border-radius]"
            ref={bgRef}
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2070&auto=format&fit=crop')`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
          </div>
        </div>

        <div className="container mx-auto px-4 relative z-10 pointer-events-none">
          <div className="w-full" ref={contentRef}>
            <h1 className="font-display text-[clamp(3.5rem,8vw,8.5rem)] leading-[0.9] mb-12 tracking-tighter uppercase pointer-events-auto text-white">
              {headline.map((line, i) => (
                <span key={i} className="block overflow-hidden">
                  <span
                    className="block will-change-transform"
                    ref={(el) => {
                      titleLinesRef.current[i] = el;
                    }}
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p className="hero-subtitle text-[clamp(1.1rem,1.8vw,1.4rem)] text-white max-w-[600px] mt-[-2rem] mb-16 font-light pointer-events-auto font-body leading-relaxed">
              Premium travel & logistics for NGOs, governments, <br /> and
              developmental partners worldwide.
            </p>
          </div>
        </div>

        {/* Sticky CTA / Form */}
        <div
          className="cta-stick absolute bottom-10 left-0 w-full flex justify-center z-100"
          ref={ctaRef}
        >
          <div
            className={`relative flex items-center justify-center transition-[width] duration-600 ease-[cubic-bezier(0.19,1,0.22,1)] ${isExpanded ? "w-full max-w-400" : ""}`}
            ref={magneticRef}
          >
            {!isExpanded ? (
              <div
                className="flex items-center gap-2 cursor-pointer bg-white/10 p-2 rounded-full backdrop-blur-md transition-transform duration-300 z-10 group hover:bg-white/20"
                onClick={() => setIsExpanded(true)}
              >
                <button className="bg-white px-4 py-3 text-black text-md font-bold rounded-full tracking-tight cursor-pointer font-display flex items-center justify-center">
                  Request a Proposal
                </button>
                <div className="w-12.5 h-12.5 bg-white text-black rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[15deg]">
                  <Plane size={24} />
                </div>
              </div>
            ) : (
              <div className="w-full bg-white rounded-3xl px-16 py-12 relative text-black shadow-[0_30px_60px_rgba(0,0,0,0.3)] animate-[slideUpFade_0.6s_cubic-bezier(0.19,1,0.22,1)] z-20">
                <button
                  className="absolute -top-14 left-1/2 -translate-x-1/2 bg-white border-none w-10 h-10 rounded-full flex items-center justify-center cursor-pointer shadow-[0_4px_15px_rgba(0,0,0,0.15)] transition-transform hover:scale-110 z-30"
                  onClick={() => setIsExpanded(false)}
                >
                  <X size={20} />
                </button>
                <div className="flex items-center">
                  <span className="font-display text-5xl tracking-[-0.03em] mr-12">
                    Contact
                  </span>
                  <div className="flex-1 flex items-center">
                    <div className="flex-1 flex flex-col gap-1.5 border-l border-[#efefef] px-8">
                      <label className="text-[0.6rem] tracking-[0.15em] text-black font-bold font-display uppercase">
                        NAME
                      </label>
                      <input
                        type="text"
                        placeholder="Type..."
                        className="border-none text-xl font-medium text-black outline-none w-full font-body placeholder:text-[#ccc] bg-transparent"
                      />
                    </div>
                    <div className="flex-1 flex flex-col gap-1.5 border-l border-[#efefef] px-8">
                      <label className="text-[0.6rem] tracking-[0.15em] text-black font-bold font-display uppercase">
                        EMAIL
                      </label>
                      <input
                        type="email"
                        placeholder="Email..."
                        className="border-none text-xl font-medium text-black outline-none w-full font-body placeholder:text-[#ccc] bg-transparent"
                      />
                    </div>
                    <div className="flex-1 flex flex-col gap-1.5 border-l border-[#efefef] px-8">
                      <label className="text-[0.6rem] tracking-[0.15em]text-black font-bold font-display uppercase">
                        PHONE
                      </label>
                      <input
                        type="tel"
                        placeholder="Phone..."
                        className="border-none text-xl font-medium text-black outline-none w-full font-body placeholder:text-[#ccc] bg-transparent"
                      />
                    </div>
                    <div className="flex-1 flex flex-col gap-1.5 border-l border-[#efefef] px-8">
                      <label className="text-[0.6rem] tracking-[0.15em] text-black font-bold font-display uppercase">
                        CITY
                      </label>
                      <input
                        type="text"
                        placeholder="City..."
                        className="border-none text-xl font-medium text-black outline-none w-full font-body placeholder:text-[#ccc] bg-transparent"
                      />
                    </div>
                  </div>
                  <button className="w-14 h-14 bg-[#1a1a1a] border-none rounded-full flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-110 hover:rotate-[10deg] ml-8">
                    <Plane size={22} className="text-white fill-current" />
                  </button>
                </div>
                <div className="mt-8 ml-74 flex items-center gap-3 text-[0.6rem] text-[#aaa] font-bold uppercase tracking-widest">
                  <input
                    type="checkbox"
                    id="privacy"
                    className="w-3 h-3 rounded-full border-2 border-[#eee] appearance-none checked:bg-black checked:border-black cursor-pointer transition-all relative"
                  />
                  <label htmlFor="privacy" className="cursor-pointer">
                    BY SUBMITTING, YOU AGREE <br /> TO OUR{" "}
                    <span className="underline hover:text-black transition-colors">
                      PRIVACY POLICY
                    </span>
                  </label>
                </div>
              </div>
            )}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] -z-10 pointer-events-none blur-[20px]" />
          </div>
        </div>

        <div className="absolute right-16 bottom-[5%] z-[100] mix-blend-difference">
          <div className="flex flex-col items-center gap-6">
            <span className="[writing-mode:vertical-rl] [text-orientation:mixed] text-[0.75rem] tracking-[0.3em] font-semibold text-white opacity-60">
              SCROLL TO DISCOVER
            </span>
            <div className="text-white animate-[arrowPulse_2s_infinite_ease-in-out]">
              <ArrowDown size={20} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
