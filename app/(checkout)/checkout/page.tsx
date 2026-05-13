'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { Suspense } from 'react';
import UPISection from '@/components/checkout/UPISection';
import UTRForm from '@/components/checkout/UTRForm';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const PLAN_DETAILS: Record<string, { name: string, price: string, period: string, amount: string }> = {
  monthly: { name: 'Starter', price: '₹2,499', period: '1 Month', amount: '2499' },
  sixmonth: { name: 'Pro', price: '₹11,999', period: '6 Months', amount: '11999' },
  annual: { name: 'Elite', price: '₹19,999', period: '12 Months', amount: '19999' }
};

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const plan = searchParams.get('plan') || 'monthly';
  
  const details = PLAN_DETAILS[plan];

  if (!details) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-text-primary mb-4">Invalid Plan Selected</h2>
        <Link href="/pricing" className="text-gold underline">Return to Pricing</Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8">
        <button onClick={() => router.back()} className="flex items-center gap-2 text-text-muted hover:text-gold transition-colors text-sm font-medium">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
      </div>

      <div className="bg-bg-card border-b border-border/50 p-6 md:p-8 rounded-t-xl">
        <span className="text-xs font-bold uppercase tracking-widest text-gold mb-2 block">Order Summary</span>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-text-primary mb-2">
          You are purchasing: <span className="text-gold">{details.name} Plan</span>
        </h2>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-text-primary">{details.price}</span>
          <span className="text-text-muted">for {details.period}</span>
        </div>
      </div>

      <div className="p-1">
        <UPISection amount={details.amount} />
      </div>

      <div className="p-1">
        <UTRForm plan={plan} amount={details.amount} />
      </div>
    </>
  );
}

export default function CheckoutPage() {
  return (
    <div className="min-h-screen bg-bg-primary pt-24 pb-32">
      <div className="max-w-3xl mx-auto px-6">
        <Suspense fallback={<div className="text-gold text-center">Loading checkout...</div>}>
          <CheckoutContent />
        </Suspense>
      </div>
    </div>
  );
}
