"use client";

export default function Contact() {
  return (
    <section className="py-24 md:py-40 bg-white" id="contact">
      <div className="container mx-auto px-4 h-full flex flex-col justify-between">
        <div className="text-center mb-auto pt-[5vh] md:pt-[10vh]">
          <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] mb-8 max-w-[900px] mx-auto leading-[1.1] text-black">
            Ready To Elevate Your Logistics?
          </h2>
          <p className="text-xl text-black/50 mb-16 font-body max-w-xl mx-auto">
            Partner with Elshava for reliable, premium support and
            mission-critical excellence.
          </p>
          <button className="text-xl md:text-2xl px-12 md:px-16 py-5 md:py-6 bg-black text-white rounded-full cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 hover:bg-accent hover:shadow-2xl">
            Inquire Now
          </button>
        </div>

        <footer className="mt-[15vh] pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-12 text-center md:text-left">
          <div className="flex flex-col gap-3">
            <span className="font-display font-bold text-2xl tracking-tighter">
              ELSHAVA
            </span>
            <span className="text-sm text-black/40 font-body">
              &copy; {new Date().getFullYear()} Elshava Travels & Logistics Ltd.
            </span>
          </div>

          <div className="flex items-center gap-8 md:gap-12">
            <a
              href="#"
              className="text-sm font-semibold text-black/40 transition-all duration-200 hover:text-black hover:tracking-widest uppercase"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm font-semibold text-black/40 transition-all duration-200 hover:text-black hover:tracking-widest uppercase"
            >
              Terms
            </a>
            <a
              href="mailto:info@elshava.com"
              className="text-sm font-semibold text-black/40 transition-all duration-200 hover:text-black hover:tracking-widest flex items-center gap-2 uppercase"
            >
              info@elshava.com
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
