'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import PricingCards from '@/components/PricingCards';
import Footer from '@/components/Footer';
import PaymentModal from '@/components/PaymentModal';
import { supabase } from '@/lib/supabaseClient';
import type { Plan } from '@/types';
import { PLANS } from '@/types';
import { Suspense } from 'react';

function PricingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const planParam = searchParams.get('plan') as Plan | null;
  const [paymentPlan, setPaymentPlan] = useState<{ plan: Plan; price: number } | null>(null);

  useEffect(() => {
    if (!planParam || planParam === 'free') return;

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (!user) {
        router.push(`/auth/signup?redirect=/pricing?plan=${planParam}`);
        return;
      }
      const planInfo = PLANS.find((p) => p.id === planParam);
      if (planInfo) setPaymentPlan({ plan: planParam, price: planInfo.price });
    });
  }, [planParam, router]);

  const handleSuccess = (plan: Plan) => {
    setPaymentPlan(null);
    router.push('/dashboard');
  };

  return (
    <>
      <PricingCards />
      {paymentPlan && (
        <PaymentModal
          plan={paymentPlan.plan}
          price={paymentPlan.price}
          onClose={() => setPaymentPlan(null)}
          onSuccess={handleSuccess}
        />
      )}
    </>
  );
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />
      <div className="pt-20">
        {/* Hero */}
        <div className="text-center pt-16 pb-4 px-6">
          <span className="text-[#C8A050] text-xs font-semibold tracking-[0.3em] uppercase block mb-4">
            Pricing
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
            Invest In Your{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #E2C07A 0%, #C8A050 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Future
            </span>
          </h1>
          <p className="text-white/40 text-base max-w-lg mx-auto">
            Flexible plans built for every stage of your creator journey.
          </p>
        </div>

        <Suspense fallback={null}>
          <PricingContent />
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}
