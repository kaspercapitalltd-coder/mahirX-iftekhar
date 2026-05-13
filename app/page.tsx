import HeroSection from '@/components/home/HeroSection';
import StatsBar from '@/components/home/StatsBar';
import SocialProofTicker from '@/components/home/SocialProofTicker';
import TradeResultsSection from '@/components/home/TradeResultsSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <SocialProofTicker />
      <StatsBar />
      <TradeResultsSection />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
