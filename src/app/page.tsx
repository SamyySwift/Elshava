import Hero from "@/components/Hero";
import WhoWeServe from "@/components/WhoWeServe";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Trust from "@/components/Trust";
import Values from "@/components/Values";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhoWeServe />
      <Services />
      <HowItWorks />
      <Trust />
      <Values />
      <Contact />
    </main>
  );
}
