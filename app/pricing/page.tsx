import PricingCards from '@/components/pricing/PricingCards';
import { Lock, ShieldCheck, Zap, Server } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Unlock your trading edge with our institutional grade F&O signals.',
};

export default function PricingPage() {
  return (
    <div className="py-24 bg-bg-primary min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs font-bold tracking-widest uppercase rounded-full mb-6 border border-gold/20">
            Professional Tier Access
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-text-primary mb-6">
            Unlock Your Trading Edge.
          </h1>
          <p className="text-xl text-text-muted max-w-2xl mx-auto">
            Precision-engineered intelligence for serious market players. Choose your growth weapon.
          </p>
        </div>

        <PricingCards />

        {/* Trust Badges */}
        <div className="mt-24 border-t border-border pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-3">
              <Lock className="w-8 h-8 text-gold" />
              <span className="text-sm font-medium text-text-muted">256-bit SSL Encrypted</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-gold" />
              <span className="text-sm font-medium text-text-muted">Manual Payment Verification</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Zap className="w-8 h-8 text-gold" />
              <span className="text-sm font-medium text-text-muted">Instant Telegram Access on Approval</span>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Server className="w-8 h-8 text-gold" />
              <span className="text-sm font-medium text-text-muted">SEBI Disclaimer Compliant</span>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-32 max-w-3xl mx-auto">
          <h2 className="text-3xl font-serif font-bold text-center mb-12 text-text-primary">Frequently Asked Questions</h2>
          <div className="flex flex-col gap-6">
            <div className="bg-bg-card p-6 rounded-lg border border-border">
              <h4 className="font-bold text-text-primary mb-2">How does payment work?</h4>
              <p className="text-text-muted text-sm leading-relaxed">
                We accept UPI payments only. After selecting a plan, you&apos;ll see our UPI QR code and UPI ID. Pay, then submit your UTR number + payment screenshot on WhatsApp to +919106713107. Our team manually verifies within 2-4 hours.
              </p>
            </div>
            <div className="bg-bg-card p-6 rounded-lg border border-border">
              <h4 className="font-bold text-text-primary mb-2">How do I get Telegram access?</h4>
              <p className="text-text-muted text-sm leading-relaxed">
                Once payment is verified by our team, you&apos;ll receive an email with your exclusive Telegram invite link within minutes of approval.
              </p>
            </div>
            <div className="bg-bg-card p-6 rounded-lg border border-border">
              <h4 className="font-bold text-text-primary mb-2">What instruments do you cover?</h4>
              <p className="text-text-muted text-sm leading-relaxed">
                We cover NSE/BSE F&O — primarily Nifty 50, Bank Nifty, and Fin Nifty. Both weekly expiry intraday scalps and positional swing trades.
              </p>
            </div>
            <div className="bg-bg-card p-6 rounded-lg border border-border">
              <h4 className="font-bold text-text-primary mb-2">Is there a refund policy?</h4>
              <p className="text-text-muted text-sm leading-relaxed">
                Due to the nature of digital access to our private Telegram channel, we do not offer refunds once Telegram access has been granted. Please review our full refund policy.
              </p>
            </div>
            <div className="bg-bg-card p-6 rounded-lg border border-border">
              <h4 className="font-bold text-text-primary mb-2">Are you SEBI registered?</h4>
              <p className="text-text-muted text-sm leading-relaxed">
                No. The Capital Guru is not SEBI registered. All signals are for educational purposes only. Trade at your own risk.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
