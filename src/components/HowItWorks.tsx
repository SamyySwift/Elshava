'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef } from 'react';

const steps = [
  {
    title: "Consultation",
    desc: "We analyze your specific requirements, constraints, and objectives to understand your unique needs and deliver tailored solutions."
  },
  {
    title: "Strategy",
    desc: "Our team designs a comprehensive logistical or travel plan to maximize efficiency, minimize costs, and ensure seamless execution."
  },
  {
    title: "Execution",
    desc: "Seamless implementation with 24/7 support and real-time monitoring throughout the journey, ensuring everything runs perfectly."
  },
  {
    title: "Analysis",
    desc: "Post-operation reporting and optimization insights for continuous improvement and enhanced future performance."
  }
];

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xParallax = useTransform(scrollYProgress, [0, 1], ["50%", "-50%"]);
  const smoothX = useSpring(xParallax, { stiffness: 50, damping: 20 });

  return (
    <section ref={containerRef} className="min-h-screen bg-[#251e1d] text-white py-32 md:py-40 px-6 md:px-12 relative overflow-hidden z-20">
      
      {/* Parallax Background Text */}
      <motion.div 
        style={{ x: smoothX }}
        className="absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap pointer-events-none opacity-[0.03] select-none"
      >
        <h2 className="text-[30vw] tracking-tighter leading-none font-display text-white">
          PROCESS PROCESS PROCESS
        </h2>
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-8xl lg:text-9xl font-bold mb-32 md:mb-48 tracking-tighter text-center md:text-left font-display"
        >
          SEAMLESS <br/> <span className="text-white/20">EXECUTION.</span>
        </motion.h2>

        <div className="flex flex-col gap-24 md:gap-32">
          {steps.map((step, i) => (
            <StepItem key={i} title={step.title} desc={step.desc} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StepItem({ title, desc, index }: { title: string, desc: string, index: number }) {
    const itemRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: itemRef,
        offset: ["start end", "center center", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
    const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
    const ySkew = useTransform(scrollYProgress, [0, 1], [10, -10]);
    const brightness = useTransform(scrollYProgress, [0, 0.5, 1], ["brightness(0.3)", "brightness(1)", "brightness(0.3)"]);

    return (
        <motion.div 
            ref={itemRef}
            style={{ 
                scale, 
                opacity, 
                filter: brightness,
                rotateX: ySkew 
            }}
            className={`w-full max-w-4xl flex flex-col ${index % 2 === 0 ? 'ml-0' : 'ml-auto text-right'} group`}
        >
            <div className="border-l-2 border-white/10 group-even:border-l-0 group-even:border-r-2 pl-8 group-even:pr-8 group-even:pl-0 py-4">
                <span className="text-xs font-bold tracking-[0.5em] text-white/40 mb-4 block uppercase font-display">
                    0{index + 1} // STEP
                </span>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight font-display uppercase text-white">
                    {title}
                </h3>
                <p className="text-lg md:text-xl lg:text-2xl text-white/60 max-w-xl leading-relaxed group-even:ml-auto font-body">
                    {desc}
                </p>
            </div>
            
            {/* Visual Line Accent */}
            <motion.div 
                className="h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent w-full mt-8"
                style={{ scaleX: scrollYProgress }}
            />
        </motion.div>
    );
}
