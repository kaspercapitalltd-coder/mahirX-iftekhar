'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Phone, CheckCircle2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function UTRForm({ plan, amount }: { plan: string, amount: string }) {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<any>(null);
  
  // Form fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [telegram, setTelegram] = useState('');
  const [utr, setUtr] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
        setEmail(session.user.email || '');
        setName(session.user.user_metadata?.full_name || '');
      }
    };
    getUser();
  }, [supabase]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!utr || !utr.match(/^[A-Z0-9]{12,22}$/i)) {
      toast.error('Invalid UTR format. Must be 12-22 characters.');
      return;
    }

    setLoading(true);
    
    try {
      // Call the real API for subscription submission
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          plan,
          utr,
          amount,
          fullName: name,
          whatsapp,
          telegram
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Submission failed');
      }

      setSubmitted(true);
      toast.success('Details submitted! Now send on WhatsApp.');

      // Format WhatsApp message
      const planLabel = plan.charAt(0).toUpperCase() + plan.slice(1);
      const message = `🔔 *New Payment Submission — The Capital Guru*

📋 *Submission Summary*
👤 *Name:* ${name}
📧 *Email:* ${email}
💬 *WhatsApp:* ${whatsapp}
📲 *Telegram ID:* ${telegram}

💳 *Plan:* ${planLabel} (₹${Number(amount).toLocaleString('en-IN')})
🔑 *UTR Number:* ${utr}

*Please verify the attached payment screenshot.*`;

      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/919106713107?text=${encodedMessage}`;
      
      // Redirect after a short delay so user sees the success state
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1500);

    } catch (error: any) {
      toast.error(error.message || 'Failed to submit payment');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-bg-card border border-green/50 rounded-xl p-8 shadow-2xl mt-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-12 h-12 text-green" />
        </div>
        <h3 className="text-2xl font-serif font-bold text-text-primary mb-4">Submission Ready!</h3>
        <p className="text-text-muted mb-8 leading-relaxed max-w-md mx-auto">
          Your details are saved. We are now redirecting you to WhatsApp to send the final confirmation and payment screenshot.
        </p>
        
        <div className="bg-bg-elevated border border-border p-6 rounded-lg text-left max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <Phone className="w-5 h-5 text-gold" />
            <span className="font-bold text-text-primary">WhatsApp Verification</span>
          </div>
          <p className="text-sm text-text-muted mb-6">
            If you aren&apos;t redirected automatically, click the button below to send your details.
          </p>
          <button
            onClick={() => {
              const planLabel = plan.charAt(0).toUpperCase() + plan.slice(1);
              const message = `🔔 *New Payment Submission — The Capital Guru*\n\n📋 *Submission Summary*\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n💬 *WhatsApp:* ${whatsapp}\n📲 *Telegram ID:* ${telegram}\n\n💳 *Plan:* ${planLabel} (₹${Number(amount).toLocaleString('en-IN')})\n🔑 *UTR Number:* ${utr}\n\n*Please verify the attached payment screenshot.*`;
              window.open(`https://wa.me/919106713107?text=${encodeURIComponent(message)}`, '_blank');
            }}
            className="inline-block outline-none text-center text-[#000000] bg-gold w-full px-6 py-4 rounded-md transition-all font-bold hover:bg-gold-hover shadow-lg"
          >
            Open WhatsApp
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-bg-card border border-border rounded-xl p-6 md:p-8 mt-8 shadow-xl">
      <h3 className="text-xl font-serif font-bold text-text-primary mb-6 border-b border-border pb-4 flex items-center gap-2">
        <span className="w-1.5 h-6 bg-gold rounded-full" />
        Verify Your Payment
      </h3>
      
      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-bg-primary border border-border rounded-md px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
              placeholder="As per records"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Email Address</label>
            <input
              type="email"
              value={email}
              disabled
              className="w-full bg-bg-primary/50 border border-border rounded-md px-4 py-3 text-text-muted cursor-not-allowed"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">WhatsApp Number</label>
            <input
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              required
              className="w-full bg-bg-primary border border-border rounded-md px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
              placeholder="+91 98765 43210"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Telegram ID</label>
            <input
              type="text"
              value={telegram}
              onChange={(e) => setTelegram(e.target.value)}
              required
              className="w-full bg-bg-primary border border-border rounded-md px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
              placeholder="@username"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Plan Selected</label>
            <input
              type="text"
              value={plan.charAt(0).toUpperCase() + plan.slice(1)}
              disabled
              className="w-full bg-bg-primary/50 border border-border rounded-md px-4 py-3 text-text-muted cursor-not-allowed"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">Amount Paid</label>
            <input
              type="text"
              value={`₹${Number(amount).toLocaleString('en-IN')}`}
              disabled
              className="w-full bg-bg-primary/50 border border-border rounded-md px-4 py-3 text-text-muted cursor-not-allowed"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-text-muted mb-2">12-Digit UTR / Reference Number</label>
          <input
            type="text"
            value={utr}
            onChange={(e) => setUtr(e.target.value)}
            required
            className="w-full bg-bg-primary border border-border rounded-md px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors font-mono tracking-widest text-lg"
            placeholder="3123XXXXXXXX"
          />
          <p className="text-[10px] text-text-dim mt-2 uppercase tracking-wide">
            Double check the UTR number to avoid rejection
          </p>
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full flex flex-col items-center justify-center py-4 px-4 border border-transparent rounded-md shadow-[0_0_20px_rgba(201,168,76,0.3)] text-lg font-bold text-[#000000] bg-gradient-to-r from-gold via-[#E8C96D] to-[#A07828] hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold focus:ring-offset-bg-card transition-all disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                Processing Submission...
              </span>
            ) : (
              <>
                <span>Submit & Verify on WhatsApp</span>
                <span className="text-[10px] uppercase tracking-[0.2em] opacity-80 font-medium mt-1">Manual Approval Required</span>
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
