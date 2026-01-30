'use client';

// Placeholder partner names/logos
const partners = [
    "International Red Cross",
    "UNICEF",
    "World Vision",
    "Doctors Without Borders",
    "Save the Children",
    "USAID",
    "Oxfam",
    "World Health Organization"
];

export default function Trust() {
    return (
        <section className="py-24 md:py-40 bg-white border-y border-black/10 overflow-hidden">
            <div className="container mx-auto px-4">
                <p className="text-center uppercase tracking-[0.1em] text-sm text-black/40 mb-16 font-semibold">
                    Trusted by global organizations
                </p>
            </div>
            <div className="relative w-screen max-w-full overflow-hidden h-[60px] cursor-default">

                <div className="absolute whitespace-nowrap will-change-transform animate-marquee flex items-center gap-16 pl-16">
                    {[...partners, ...partners, ...partners].map((partner, i) => (
                        <div key={i} className="text-2xl font-semibold text-black opacity-40 transition-opacity duration-300 hover:opacity-100 cursor-default font-display">
                            <span>{partner}</span> 
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
