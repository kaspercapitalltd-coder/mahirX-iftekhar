import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false })
    .limit(1)
    .single();

  return (
    <div className="max-w-5xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-serif font-bold text-text-primary mb-2">
          Welcome back, {user?.user_metadata?.full_name || 'Trader'}
        </h1>
        <p className="text-text-muted">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </header>

      {/* Subscription Status Card */}
      <section className="bg-bg-card border border-border rounded-xl p-8 shadow-xl mb-10 relative overflow-hidden">
        {/* Glow effect */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold/20 blur-[80px] rounded-full point-events-none" />

        <div className="relative z-10">
          <h2 className="text-xl font-bold text-text-primary mb-6 flex items-center gap-2">
            Access Status
          </h2>
          
          {(!subscription || subscription.status === 'rejected') ? (
             <div className="bg-bg-primary border border-border rounded-lg p-6 text-center">
               <div className="w-16 h-16 rounded-full bg-border/50 flex items-center justify-center mx-auto mb-4 text-text-dim">
                 <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
               </div>
               <h3 className="text-lg font-bold text-text-primary mb-2">{subscription?.status === 'rejected' ? 'Verification Failed' : 'No Active Subscription'}</h3>
               <p className="text-text-muted mb-6 text-sm max-w-md mx-auto">
                 {subscription?.status === 'rejected' 
                   ? `Reason: ${subscription.rejection_reason || 'UTR proof could not be verified.'}. Please resubmit with correct details.` 
                   : 'You don\'t have an active subscription. Unlock our private Telegram channel and get institutional-grade signals today.'}
               </p>
               <Link href="/pricing" className="inline-block text-[#000000] bg-gold px-8 py-3 rounded-md font-bold transition-all hover:bg-gold-hover shadow-[0_0_15px_rgba(201,168,76,0.3)]">
                 {subscription?.status === 'rejected' ? 'Resubmit Payment' : 'View Plans'}
               </Link>
             </div>
          ) : subscription.status === 'pending' ? (
            <div className="bg-bg-primary/30 border border-gold/30 rounded-lg p-6 flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
                <svg className="w-8 h-8 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-lg font-bold text-text-primary mb-1 text-gold">Verification Pending</h3>
                <p className="text-sm text-text-muted mb-2">Our analyst desk is currently verifying UTR: <span className="font-mono text-gold">{subscription.utr_number}</span></p>
                <div className="text-[10px] uppercase tracking-widest text-text-dim">Response Time: 2-6 Trading Hours</div>
              </div>
              <button disabled className="px-6 py-2 bg-gold/10 text-gold border border-gold/20 rounded-md font-bold text-xs uppercase cursor-not-allowed">
                Verification in Progress
              </button>
            </div>
          ) : (
            <div className="bg-bg-primary/30 border border-green/30 rounded-lg p-6 flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-green/10 border border-green/20 flex items-center justify-center text-green">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center gap-2 mb-1 justify-center md:justify-start">
                  <h3 className="text-lg font-bold text-text-primary">Institutional Access Active</h3>
                  <span className="text-[10px] font-bold bg-gold/10 text-gold px-2 py-0.5 rounded border border-gold/20 uppercase">
                    {subscription.plan_name}
                  </span>
                </div>
                <p className="text-sm text-text-muted">Your subscription is valid until <span className="text-text-primary font-bold">{new Date(subscription.ends_at).toLocaleDateString()}</span></p>
              </div>
              <a 
                href={subscription.telegram_invite_link || '#'} 
                target="_blank" 
                rel="noreferrer"
                className="px-8 py-3 bg-gold text-black rounded-md font-bold transition-all hover:bg-gold-hover shadow-lg hover:scale-105"
              >
                Enter Private Channel
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Quick Stats Row */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-bg-card border border-border p-6 rounded-xl">
          <div className="text-sm text-text-muted mb-2 uppercase tracking-wider">Plan Coverage</div>
          <div className="font-bold text-gold">Nifty + BankNifty + FinNifty F&O</div>
        </div>
        <div className="bg-bg-card border border-border p-6 rounded-xl">
          <div className="text-sm text-text-muted mb-2 uppercase tracking-wider">Signal Frequency</div>
          <div className="font-bold text-gold">Daily Real-time Alerts</div>
        </div>
        <div className="bg-bg-card border border-border p-6 rounded-xl">
          <div className="text-sm text-text-muted mb-2 uppercase tracking-wider">Approach</div>
          <div className="font-bold text-gold">Risk-Managed Entries</div>
        </div>
      </section>
    </div>
  );
}
