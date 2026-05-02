import FinalCTA from "@/components/FinalCTA";
import Hero from "@/components/Hero";
import Identification from "@/components/Identification";
import Navbar from "@/components/Navbar";
import NicheSelector from "@/components/NicheSelector";
import Objections from "@/components/Objections";
import ProblemCarousel from "@/components/ProblemCarousel";
import Solution from "@/components/Solution";
import Transition from "@/components/Transition";
import Trust from "@/components/Trust";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function App() {
  useScrollReveal();
  return (
    <main className="bg-[#0A0A0A] text-white min-h-screen overflow-x-hidden">
      <Navbar />
      <div className="pt-16">
        <Hero />
        <NicheSelector />
        <Identification />
        <ProblemCarousel />
        <Transition />
        <Solution />
        <Trust />
        <Objections />
        <FinalCTA />
      </div>
    </main>
  );
}
