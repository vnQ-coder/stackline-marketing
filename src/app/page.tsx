import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { StatsBar } from "@/components/sections/stats-bar";
import { Problem } from "@/components/sections/problem";
import { Features } from "@/components/sections/features";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Integrations } from "@/components/sections/integrations";
import { Comparison } from "@/components/sections/comparison";
import { Pricing } from "@/components/sections/pricing";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050706] text-[#d9f5e4]">
      <Navbar />
      <Hero />
      <StatsBar />
      <Problem />
      <Features />
      <HowItWorks />
      <Integrations />
      <Comparison />
      <Pricing />
      <Testimonials />
      <FAQ />
      <FinalCta />
      <Footer />
    </main>
  );
}
