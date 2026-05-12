import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import UTRForm from '@/components/checkout/UTRForm';
import UPISection from '@/components/checkout/UPISection';

export default async function CheckoutPage({ searchParams }: { searchParams: { plan?: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirect=/checkout?plan=${searchParams.plan || 'monthly'}`);
  }

  const plan = searchParams.plan || 'monthly';
  const planData: Record<string, { label: string, amount: string }> = {
    monthly: { label: 'Monthly', amount: '2,499' },
    sixmonth: { label: 'Pro 6 Month', amount: '11,999' },
    annual: { label: 'Elite Annual', amount: '19,999' }
  };

  const selectedPlan = planData[plan] || planData.monthly;

  return (
    <div className="min-h-screen bg-bg-primary py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
            Secure <span className="text-gold">Checkout</span>
          </h1>
          <p className="text-text-muted">Complete your payment to unlock institutional-grade trading insights.</p>
        </header>

        <div className="grid grid-cols-1 gap-12">
          {/* Order Summary */}
          <div className="bg-bg-card border border-border rounded-xl p-8 shadow-xl">
            <h3 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold text-xs">01</div>
              Order Summary
            </h3>
            <div className="flex justify-between items-center py-4 border-b border-border/50">
              <div>
                <div className="text-lg font-bold text-white uppercase">{selectedPlan.label} Plan</div>
                <div className="text-sm text-text-muted">Instant Access to All Signals</div>
              </div>
              <div className="text-xl font-serif font-bold text-gold">₹{selectedPlan.amount}</div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <h3 className="text-xl font-bold text-text-primary flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold text-xs">02</div>
              Payment Details
            </h3>
            <UPISection amount={selectedPlan.amount} />
            <UTRForm plan={plan} amount={selectedPlan.amount} />
          </div>
        </div>
      </div>
    </div>
  );
}
