import { Hero } from "@/components/Hero";
import { ThreeBackground } from "@/components/ThreeBackground";
import { Pricing } from "@/components/Pricing";
import { Features } from "@/components/Features";
import { HowItWorks } from "@/components/HowItWorks";
import { FAQ } from "@/components/FAQ";
import { CTA } from "@/components/CTA";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      <ThreeBackground />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <CTA />
    </main>
  );
}
