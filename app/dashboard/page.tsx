'use client';

export const dynamic = 'force-dynamic';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { supabase } from '@/lib/supabaseClient';
import type { UserRow, Plan } from '@/types';
import { PLAN_COLORS, PLANS } from '@/types';
import PaymentModal from '@/components/PaymentModal';
import Navbar from '@/components/Navbar';
import {
  LayoutDashboard, Crown, BookOpen, BarChart3, Settings,
  ArrowUpRight, Plus, ChevronRight, Zap, LogOut, TrendingUp,
  Star, Check, Lock
} from 'lucide-react';
import clsx from 'clsx';

type Tab = 'overview' | 'plan' | 'blog';

export default function DashboardPage() {
  const router = useRouter();
  const [userData, setUserData] = useState<UserRow | null>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('overview');
  const [paymentPlan, setPaymentPlan] = useState<{ plan: Plan; price: number } | null>(null);
  const [blogCount, setBlogCount] = useState(0);

  useEffect(() => {
    async function fetchData() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push('/auth/login'); return; }

      const { data: profile } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();

      if (!profile) {
        // Create profile if it doesn't exist
        const name = user.user_metadata?.name || user.email?.split('@')[0] || 'User';
        const { data: newProfile } = await supabase
          .from('users')
          .insert({ id: user.id, email: user.email!, name, plan: 'free' })
          .select()
          .single();
        setUserData(newProfile);
      } else {
        setUserData(profile);
      }

      const { count } = await supabase
        .from('blogs')
        .select('id', { count: 'exact', head: true })
        .eq('user_id', user.id);
      setBlogCount(count ?? 0);
      setLoading(false);
    }
    fetchData();
  }, [router]);

  const handleUpgrade = (plan: Plan) => {
    const price = PLANS.find((p) => p.id === plan)?.price ?? 0;
    setPaymentPlan({ plan, price });
  };

  const handlePaymentSuccess = async (plan: Plan) => {
    setPaymentPlan(null);
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase.from('users').select('*').eq('id', user.id).single();
      setUserData(data);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-12 h-12 rounded-full border-2 border-white/10 animate-spin"
            style={{ borderTopColor: '#E50914' }}
          />
          <p className="text-white/30 text-sm">Loading your dashboard…</p>
        </div>
      </div>
    );
  }

  if (!userData) return null;

  const planColor = PLAN_COLORS[userData.plan];
  const currentPlanInfo = PLANS.find((p) => p.id === userData.plan)!;

  const tabs: { id: Tab; icon: React.ElementType; label: string }[] = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'plan', icon: Crown, label: 'Subscription' },
    { id: 'blog', icon: BookOpen, label: 'Blog' },
  ];

  return (
    <div className="min-h-screen bg-[#080808]">
      <Navbar />

      <div className="max-w-7xl mx-auto px-6 pt-24 pb-16">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <p className="text-white/30 text-sm mb-1">Welcome back,</p>
            <h1
              className="text-white"
              style={{
                fontFamily: "'Bebas Neue', cursive",
                fontSize: 'clamp(2rem, 5vw, 3.5rem)',
                letterSpacing: '0.04em',
                lineHeight: 1,
              }}
            >
              {userData.name}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{
                background: planColor.bg,
                border: `1px solid ${planColor.border}`,
                color: planColor.text,
              }}
            >
              <Star size={10} fill="currentColor" />
              {userData.plan.toUpperCase()} PLAN
            </span>
            <button
              onClick={handleSignOut}
              className="btn-outline flex items-center gap-1.5 text-xs px-4 py-2 rounded-lg"
            >
              <LogOut size={13} />
              Sign Out
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8 p-1 rounded-xl w-fit" style={{ background: '#111111', border: '1px solid #1A1A1A' }}>
          {tabs.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={clsx(
                'flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                tab === id
                  ? 'text-white shadow-lg'
                  : 'text-white/40 hover:text-white/70'
              )}
              style={
                tab === id
                  ? { background: '#1A1A1A', boxShadow: '0 2px 8px rgba(0,0,0,0.4)' }
                  : {}
              }
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </div>

        {/* --- OVERVIEW TAB --- */}
        {tab === 'overview' && (
          <div className="space-y-6">
            {/* Stats row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  label: 'Current Plan',
                  value: userData.plan.charAt(0).toUpperCase() + userData.plan.slice(1),
                  icon: Crown,
                  color: planColor.text,
                  sub: userData.plan === 'free' ? 'Free forever' : `$${currentPlanInfo.price}/month`,
                },
                {
                  label: 'Blog Posts',
                  value: blogCount.toString(),
                  icon: BookOpen,
                  color: '#0EA5E9',
                  sub: userData.plan === 'free' ? 'Upgrade to post' : 'Total published',
                },
                {
                  label: 'Member Since',
                  value: new Date(userData.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
                  icon: TrendingUp,
                  color: '#10B981',
                  sub: 'Active account',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl p-5"
                  style={{ background: '#111111', border: '1px solid #1A1A1A' }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-white/40 text-xs font-medium uppercase tracking-wider">{stat.label}</span>
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}25` }}
                    >
                      <stat.icon size={14} style={{ color: stat.color }} />
                    </div>
                  </div>
                  <p
                    className="text-white text-2xl font-semibold mb-1"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-white/30 text-xs">{stat.sub}</p>
                </div>
              ))}
            </div>

            {/* Feature access overview */}
            <div className="rounded-xl p-6" style={{ background: '#111111', border: '1px solid #1A1A1A' }}>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold text-sm">Plan Features</h3>
                <button
                  onClick={() => setTab('plan')}
                  className="text-xs text-[#E50914] hover:text-red-400 transition-colors flex items-center gap-1"
                >
                  Manage <ChevronRight size={12} />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentPlanInfo.features.map((feature) => (
                  <div
                    key={feature.label}
                    className={clsx('flex items-center gap-3 text-sm', feature.included ? 'text-white/60' : 'text-white/20')}
                  >
                    <span
                      className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{
                        background: feature.included ? `${planColor.text}20` : 'transparent',
                        border: feature.included ? `1px solid ${planColor.text}40` : '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {feature.included
                        ? <Check size={10} style={{ color: planColor.text }} strokeWidth={3} />
                        : <Lock size={8} className="text-white/20" />
                      }
                    </span>
                    {feature.label}
                  </div>
                ))}
              </div>
            </div>

            {/* Quick actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Link
                href="/blog"
                className="rounded-xl p-5 flex items-center justify-between group transition-all duration-300"
                style={{ background: '#111111', border: '1px solid #1A1A1A' }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#0EA5E9]/15 border border-[#0EA5E9]/25 flex items-center justify-center">
                    <BookOpen size={16} className="text-[#0EA5E9]" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Browse Blog</p>
                    <p className="text-white/30 text-xs">Read latest posts</p>
                  </div>
                </div>
                <ArrowUpRight size={16} className="text-white/20 group-hover:text-white/60 transition-colors" />
              </Link>

              {userData.plan !== 'free' ? (
                <Link
                  href="/blog/new"
                  className="rounded-xl p-5 flex items-center justify-between group transition-all duration-300"
                  style={{ background: '#111111', border: '1px solid #1A1A1A' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E50914]/15 border border-[#E50914]/25 flex items-center justify-center">
                      <Plus size={16} className="text-[#E50914]" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">New Post</p>
                      <p className="text-white/30 text-xs">Share your story</p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-white/20 group-hover:text-white/60 transition-colors" />
                </Link>
              ) : (
                <button
                  onClick={() => { setTab('plan'); }}
                  className="rounded-xl p-5 flex items-center justify-between group transition-all duration-300 w-full text-left"
                  style={{ background: '#111111', border: '1px solid #1A1A1A' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#C8A050]/15 border border-[#C8A050]/25 flex items-center justify-center">
                      <Crown size={16} className="text-[#C8A050]" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">Upgrade Plan</p>
                      <p className="text-white/30 text-xs">Unlock blog posting</p>
                    </div>
                  </div>
                  <ArrowUpRight size={16} className="text-white/20 group-hover:text-white/60 transition-colors" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* --- PLAN TAB --- */}
        {tab === 'plan' && (
          <div className="space-y-6 max-w-4xl">
            {/* Current plan banner */}
            <div
              className="rounded-2xl p-6 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${planColor.bg} 0%, #111111 100%)`,
                border: `1px solid ${planColor.border}`,
              }}
            >
              <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-10">
                <Zap size={80} style={{ color: planColor.text }} />
              </div>
              <div className="relative z-10">
                <p className="text-white/40 text-xs mb-1">Active Plan</p>
                <h2
                  className="text-white mb-2"
                  style={{
                    fontFamily: "'Bebas Neue', cursive",
                    fontSize: '2.5rem',
                    letterSpacing: '0.04em',
                    color: planColor.text,
                  }}
                >
                  {userData.plan.toUpperCase()}
                </h2>
                <p className="text-white/50 text-sm">
                  {userData.plan === 'free'
                    ? 'Free forever · Upgrade to unlock more features'
                    : `$${currentPlanInfo.price}/month · Cancel anytime`}
                </p>
              </div>
            </div>

            {/* Upgrade options */}
            {userData.plan !== 'premium' && (
              <div className="space-y-3">
                <h3 className="text-white/50 text-xs font-semibold uppercase tracking-wider">Available Upgrades</h3>
                {PLANS.filter((p) => {
                  if (userData.plan === 'free') return p.id !== 'free';
                  if (userData.plan === 'basic') return p.id === 'premium';
                  return false;
                }).map((plan) => {
                  const pc = PLAN_COLORS[plan.id];
                  return (
                    <div
                      key={plan.id}
                      className="rounded-xl p-5 flex items-center justify-between gap-4"
                      style={{ background: '#111111', border: `1px solid ${pc.border}` }}
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span
                            className="text-sm font-semibold"
                            style={{ color: pc.text }}
                          >
                            {plan.name}
                          </span>
                          {plan.badge && (
                            <span
                              className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ background: `${pc.text}20`, color: pc.text }}
                            >
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-white/40 text-xs">{plan.description}</p>
                      </div>
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <span className="text-white font-semibold text-sm">${plan.price}/mo</span>
                        <button
                          onClick={() => handleUpgrade(plan.id)}
                          className="btn-red text-xs px-4 py-2 rounded-lg flex-shrink-0"
                        >
                          Upgrade
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {userData.plan === 'premium' && (
              <div
                className="rounded-xl p-5 flex items-center gap-3"
                style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)' }}
              >
                <Check size={16} className="text-green-400" />
                <p className="text-green-400 text-sm font-medium">
                  You&apos;re on the highest plan — enjoy full access to everything StreamVault offers.
                </p>
              </div>
            )}
          </div>
        )}

        {/* --- BLOG TAB --- */}
        {tab === 'blog' && (
          <div className="space-y-6">
            {userData.plan === 'free' ? (
              <div
                className="rounded-2xl p-8 text-center"
                style={{ background: '#111111', border: '1px solid #2A2A2A' }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                  style={{ background: 'rgba(200,160,80,0.12)', border: '1px solid rgba(200,160,80,0.25)' }}
                >
                  <Lock size={20} className="text-[#C8A050]" />
                </div>
                <h3 className="text-white font-semibold mb-2">Blog Posting Locked</h3>
                <p className="text-white/40 text-sm max-w-xs mx-auto mb-6">
                  Upgrade to Basic or Premium to start publishing blog posts and building your audience.
                </p>
                <button
                  onClick={() => setTab('plan')}
                  className="btn-red px-6 py-2.5 rounded-xl text-sm font-semibold"
                >
                  See Plans
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-white font-semibold">Your Posts</h3>
                    <p className="text-white/40 text-xs mt-0.5">{blogCount} published</p>
                  </div>
                  <Link
                    href="/blog/new"
                    className="btn-red flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm"
                  >
                    <Plus size={14} />
                    New Post
                  </Link>
                </div>
                <div
                  className="rounded-xl p-8 text-center"
                  style={{ background: '#111111', border: '1px solid #1A1A1A' }}
                >
                  <BookOpen size={28} className="text-white/20 mx-auto mb-3" />
                  <p className="text-white/40 text-sm">
                    {blogCount === 0
                      ? 'No posts yet. Write your first one!'
                      : `View all your posts in the Blog section.`}
                  </p>
                  <div className="flex gap-3 justify-center mt-5">
                    <Link href="/blog" className="btn-outline text-xs px-4 py-2 rounded-lg">
                      Browse Blog
                    </Link>
                    {blogCount === 0 && (
                      <Link href="/blog/new" className="btn-red text-xs px-4 py-2 rounded-lg">
                        Write First Post
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Payment Modal */}
      {paymentPlan && (
        <PaymentModal
          plan={paymentPlan.plan}
          price={paymentPlan.price}
          onClose={() => setPaymentPlan(null)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}
