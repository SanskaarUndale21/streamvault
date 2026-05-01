export type { Plan, Database, UserRow, PaymentRow, BlogRow } from './database';

export interface PlanFeature {
  label: string;
  included: boolean;
}

export interface PricingTier {
  id: 'free' | 'basic' | 'premium';
  name: string;
  price: number;
  description: string;
  features: PlanFeature[];
  highlighted: boolean;
  badge?: string;
  color: string;
}

export const PLANS: PricingTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    description: 'Start exploring with essential access',
    color: '#6B7280',
    highlighted: false,
    features: [
      { label: 'Access homepage & landing pages', included: true },
      { label: 'Read all blog posts', included: true },
      { label: 'View FAQ & documentation', included: true },
      { label: 'Limited dashboard access', included: true },
      { label: 'Create blog posts', included: false },
      { label: 'Priority support', included: false },
      { label: 'Advanced analytics', included: false },
      { label: 'API access', included: false },
    ],
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 9,
    description: 'Perfect for creators ready to publish',
    color: '#0EA5E9',
    highlighted: false,
    badge: 'Popular',
    features: [
      { label: 'Everything in Free', included: true },
      { label: 'Create & publish blog posts', included: true },
      { label: 'Full dashboard access', included: true },
      { label: 'Email support', included: true },
      { label: 'Content scheduling', included: false },
      { label: 'Priority support', included: false },
      { label: 'Advanced analytics', included: false },
      { label: 'API access', included: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 19,
    description: 'Unlimited power for serious creators',
    color: '#C8A050',
    highlighted: true,
    badge: 'Best Value',
    features: [
      { label: 'Everything in Basic', included: true },
      { label: 'Content scheduling', included: true },
      { label: 'Advanced analytics dashboard', included: true },
      { label: 'Priority support 24/7', included: true },
      { label: 'API access', included: true },
      { label: 'Custom branding', included: true },
      { label: 'Unlimited blog posts', included: true },
      { label: 'Early feature access', included: true },
    ],
  },
];

export const PLAN_COLORS = {
  free: { text: '#9CA3AF', bg: 'rgba(100,100,100,0.15)', border: 'rgba(100,100,100,0.3)' },
  basic: { text: '#38BDF8', bg: 'rgba(14,165,233,0.12)', border: 'rgba(14,165,233,0.3)' },
  premium: { text: '#C8A050', bg: 'rgba(200,160,80,0.12)', border: 'rgba(200,160,80,0.3)' },
} as const;
