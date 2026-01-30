"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus, Minus } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Travel Management",
    description:
      "Comprehensive travel solutions involving flight bookings, hotel reservations, and visa processing for international missions.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "Logistics & Transport",
    description:
      "Secure and efficient fleet management, cargo handling, and last-mile delivery in challenging environments.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "Event Coordination",
    description:
      "End-to-end planning for high-level conferences, retreats, and stakeholder meetings.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "Procurement Services",
    description:
      "Strategic sourcing and supply chain management ensuring compliance and value for money.",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState<string>(services[0].id);
  const [activeImageId, setActiveImageId] = useState<string>(services[0].id);
  const sectionRef = useRef(null);
  const imageContainerRef = useRef(null);

  const toggleService = (id: string) => {
    if (activeService === id) {
      setActiveService("");
    } else {
      setActiveService(id);
      setActiveImageId(id);
    }
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imageContainerRef.current, {
        yPercent: 20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      className="py-24 md:py-40 min-h-screen flex items-center bg-bgWarm text-textMain relative overflow-hidden"
      ref={sectionRef}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center relative z-10">
          {/* Accordion List */}
          <div className="flex flex-col justify-center min-h-150 max-w-xl">
            <span className="text-sm uppercase tracking-[0.1em] mb-12 font-semibold block opacity-60 text-start">
              OUR EXPERTISE
            </span>
            <div className="flex flex-col border-t border-black/10">
              {services.map((service) => (
                <div
                  key={service.id}
                  className={`group border-b border-black/10 cursor-pointer overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${activeService === service.id ? "pb-8 pt-8" : "py-8"}`}
                  onClick={() => toggleService(service.id)}
                >
                  <div className="flex justify-between items-center w-full transition-transform duration-500 ease-out group-hover:translate-x-4">
                    <h3
                      className={`font-display text-xl md:text-2xl leading-none m-0 transition-colors duration-500 ${activeService === service.id ? "text-black" : "text-black/40 group-hover:text-black"}`}
                    >
                      {service.title}
                    </h3>
                    <div
                      className={`transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${activeService === service.id ? "rotate-180 text-black" : "rotate-0 text-black/40 group-hover:text-black"}`}
                    >
                      {activeService === service.id ? (
                        <Minus size={24} strokeWidth={1.5} />
                      ) : (
                        <Plus size={24} strokeWidth={1.5} />
                      )}
                    </div>
                  </div>
                  <div
                    className={`grid transition-[grid-template-rows,opacity,margin] duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${activeService === service.id ? "grid-rows-[1fr] opacity-100 mt-10" : "grid-rows-[0fr] opacity-0 mt-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-base md:text-lg leading-relaxed text-black/80 font-body max-w-[90%]">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Parallax Image Container */}
          <div className="relative h-[60vh] md:h-[80vh] w-full overflow-hidden rounded-xl shadow-2xl">
            <div
              className="absolute top-[-10%] left-0 w-full h-[120%]"
              ref={imageContainerRef}
            >
              {services.map((s) => (
                <div
                  key={s.id}
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                  style={{
                    backgroundImage: `url(${s.image})`,
                    zIndex: activeImageId === s.id ? 2 : 1,
                    clipPath:
                      activeImageId === s.id
                        ? "inset(0% 0% 0% 0%)"
                        : "inset(100% 0% 0% 0%)",
                    opacity: activeImageId === s.id ? 1 : 0,
                    transform:
                      activeImageId === s.id ? "scale(1)" : "scale(1.05)",
                    transition:
                      "clip-path 1.6s cubic-bezier(0.19, 1, 0.22, 1), opacity 1s ease, transform 2.5s cubic-bezier(0.19, 1, 0.22, 1)",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
