import { Navbar } from '@/components/landing/Navbar';
import { Hero } from '@/components/landing/Hero';
import { TrustIndicators } from '@/components/landing/TrustIndicators';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { Features } from '@/components/landing/Features';
import { InteractiveDemo } from '@/components/landing/InteractiveDemo';
import { SecuritySection } from '@/components/landing/SecuritySection';
import { Pricing } from '@/components/landing/Pricing';
import { FinalCTA } from '@/components/landing/FinalCTA';
import { Footer } from '@/components/landing/Footer';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-mist">
      <Navbar />
      <main>
        <Hero />
        <TrustIndicators />
        <HowItWorks />
        <Features />
        <InteractiveDemo />
        <SecuritySection />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
