import Navbar from '@/components/Navbar';
import FAQSection from '@/components/FAQSection';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />
      <div className="pt-24">
        {/* Hero */}
        <div className="text-center py-16 px-6 relative overflow-hidden">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[200px] blur-[80px] opacity-15 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, #E50914, transparent)' }}
          />
          <span className="text-[#E50914] text-xs font-semibold tracking-[0.3em] uppercase block mb-4">
            Help Center
          </span>
          <h1
            className="text-white mb-4"
            style={{
              fontFamily: "'Bebas Neue', cursive",
              fontSize: 'clamp(3rem, 8vw, 7rem)',
              letterSpacing: '0.04em',
              lineHeight: 1,
            }}
          >
            How Can We{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF3A44 0%, #E50914 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Help?
            </span>
          </h1>
          <p className="text-white/40 text-base max-w-md mx-auto">
            Everything you need to know about StreamVault, subscriptions, and getting started.
          </p>
        </div>

        <FAQSection />

        {/* Contact CTA */}
        <div className="max-w-2xl mx-auto px-6 pb-20">
          <div
            className="rounded-2xl p-8 text-center"
            style={{ background: '#111111', border: '1px solid #2A2A2A' }}
          >
            <h3 className="text-white font-semibold mb-2">Still have questions?</h3>
            <p className="text-white/40 text-sm mb-6 max-w-xs mx-auto">
              Our support team is here to help. Reach out and we'll get back to you within 24 hours.
            </p>
            <Link
              href="mailto:support@streamvault.io"
              className="btn-red inline-block px-6 py-2.5 rounded-xl text-sm font-semibold"
            >
              Contact Support
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
