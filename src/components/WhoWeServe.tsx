'use client';

import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Globe2, HeartHandshake, Landmark } from 'lucide-react';

const clients = [
    {
        icon: HeartHandshake,
        title: "NGOs & Humanitarian",
        desc: "Rapid response logistics for mission-critical operations."
    },
    {
        icon: Globe2,
        title: "Development Partners",
        desc: "Sustainable travel management for international development."
    },
    {
        icon: Landmark,
        title: "Government Agencies",
        desc: "Compliant, secure, and efficient procurement services."
    },
    {
        icon: Building2,
        title: "Corporate Organizations",
        desc: "Executive travel and seamless event coordination."
    }
];

export default function WhoWeServe() {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef<HTMLDivElement[]>([]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(titleRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });

            gsap.from(cardsRef.current, {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                },
                y: 60,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out"
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const addToRefs = (el: HTMLDivElement | null) => {
        if (el && !cardsRef.current.includes(el)) {
            cardsRef.current.push(el);
        }
    };

    return (
        <section className="py-20 md:py-32 bg-bgWarm/30" ref={sectionRef}>
            <div className="container mx-auto px-4">
                <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] mb-20 text-center max-w-[800px] mx-auto leading-tight text-black" ref={titleRef}>
                    Trusted Partners In Progress
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {clients.map((client, index) => (
                        <div 
                            key={index} 
                            className="p-8 md:p-10 border border-black/10 rounded-2xl transition-all duration-500 bg-white hover:-translate-y-3 hover:border-accent hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] group relative" 
                            ref={addToRefs}
                        >
                            <div className="mb-10 text-accent transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                <client.icon size={48} strokeWidth={1} />
                            </div>
                            <h3 className="font-display text-2xl mb-4 text-black tracking-tight">{client.title}</h3>
                            <p className="text-black/60 leading-relaxed font-body text-base">{client.desc}</p>
                            <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-tr-2xl rounded-bl-[100px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
