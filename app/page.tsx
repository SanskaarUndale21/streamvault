import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import PricingCards from '@/components/PricingCards';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingCards />

      {/* CTA Banner */}
      <section className="relative py-20 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at 50% 50%, rgba(229,9,20,0.12) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2
            className="text-white mb-4"
            style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
              letterSpacing: '0.04em',
              lineHeight: 1,
            }}
          >
            Ready To Start
            <span
              style={{
                background: 'linear-gradient(135deg, #FF3A44 0%, #E50914 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                marginLeft: '0.2em',
              }}
            >
              Creating?
            </span>
          </h2>
          <p className="text-white/40 text-base mb-10 max-w-lg mx-auto">
            Join 12,000+ creators. No credit card required to start.
          </p>
          <Link
            href="/auth/signup"
            className="btn-red inline-flex items-center gap-2 px-10 py-4 rounded-xl text-base font-semibold"
          >
            Get Started Free
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <FAQSection />
      <Footer />
    </div>
  );
}
