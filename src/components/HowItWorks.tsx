'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const steps = [
    {
        num: "01",
        title: "Consultation",
        desc: "We analyze your specific requirements, constraints, and objectives."
    },
    {
        num: "02",
        title: "Strategy",
        desc: "Our team designs a tailored logistical or travel plan to maximize efficiency."
    },
    {
        num: "03",
        title: "Execution",
        desc: "Seamless implementation with 24/7 support and real-time monitoring."
    },
    {
        num: "04",
        title: "Analysis",
        desc: "Post-operation reporting and optimization for future engagements."
    }
];

export default function HowItWorks() {
    const sectionRef = useRef(null);
    const lineRef = useRef(null);
    const stepsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Line draws down
            gsap.from(lineRef.current, {
                scaleY: 0,
                transformOrigin: "top",
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    end: "bottom 80%",
                    scrub: true
                }
            });

            // Steps fade in
            stepsRef.current.forEach((step, i) => {
                gsap.from(step, {
                    opacity: 0,
                    x: i % 2 === 0 ? -50 : 50,
                    duration: 1,
                    scrollTrigger: {
                        trigger: step,
                        start: "top 80%",
                        end: "top 60%",
                        scrub: 1
                    }
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const addToRefs = (el: HTMLDivElement | null) => {
        if (el && !stepsRef.current.includes(el)) {
            stepsRef.current.push(el);
        }
    };

    return (
        <section className="py-24 md:py-40 overflow-hidden bg-bgWarm" ref={sectionRef}>
            <div className="container mx-auto px-4">
                <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] mb-20 text-center text-textMain">
                    The Process
                </h2>
                
                <div className="relative max-w-[1000px] mx-auto py-8">
                    {/* Continuous Line */}
                    <div 
                        className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-black/10 -translate-x-1/2 z-0" 
                        ref={lineRef} 
                    />

                    {steps.map((step, index) => (
                        <div 
                            key={index} 
                            className={`relative flex items-center w-full mb-16 last:mb-0 z-10 ${index % 2 !== 0 ? 'md:justify-end' : 'md:justify-start'} justify-start`} 
                            ref={addToRefs}
                        >
                            {/* Step Content */}
                            <div className={`w-full md:w-[45%] p-8 bg-white border border-black/5 rounded-2xl shadow-sm relative ml-12 md:ml-0 ${index % 2 !== 0 ? 'md:text-left' : 'md:text-right md:text-left-mobile'}`}>
                                <span className="block font-display text-accent text-5xl opacity-20 font-bold mb-2">
                                    {step.num}
                                </span>
                                <h3 className="text-2xl font-display mb-4 text-black">{step.title}</h3>
                                <p className="text-black/60 leading-relaxed font-body">
                                    {step.desc}
                                </p>
                            </div>

                            {/* Dot */}
                            <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-accent rounded-full -translate-x-1/2 border-4 border-bgWarm" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
