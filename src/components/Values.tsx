'use client';

import { Shield, Target, Zap, Heart } from 'lucide-react';

const values = [
    {
        icon: Shield,
        title: "Integrity",
        desc: "Unwavering commitment to ethical standards and transparency in every mission."
    },
    {
        icon: Target,
        title: "Precision",
        desc: "Excellence in execution, ensuring every detail is managed with utmost care."
    },
    {
        icon: Zap,
        title: "Agility",
        desc: "Rapid response and adaptive solutions for dynamic global challenges."
    },
    {
        icon: Heart,
        title: "Empathy",
        desc: "Deep understanding of our partners' missions and the communities they serve."
    }
];

export default function Values() {
    return (
        <section className="py-24 md:py-40 bg-[#0a0a0a] text-white">
            <div className="container mx-auto px-4">
                <div className="max-w-[800px] mb-20">
                    <span className="text-accent uppercase tracking-widest text-sm font-bold mb-4 block">Our DNA</span>
                    <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-tight">
                        Principles That Drive <br /> Global Excellence
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {values.map((v, i) => (
                        <div key={i} className="group p-10 border border-white/10 rounded-2xl hover:bg-white/5 transition-all duration-500">
                            <div className="w-16 h-16 bg-accent/20 text-accent rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                                <v.icon size={32} />
                            </div>
                            <h3 className="font-display text-2xl mb-4 tracking-tight">{v.title}</h3>
                            <p className="text-white/50 leading-relaxed font-body">{v.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
