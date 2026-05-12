'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import { Phone, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function UTRForm({ plan, amount }: { plan: string, amount: string }) {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [telegramId, setTelegramId] = useState('');
  const [utr, setUtr] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [loadingStatus, setLoadingStatus] = useState('');

  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user?.email) setEmail(user.email);
    });
  }, [supabase.auth]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!utr.match(/^[A-Z0-9]{12,22}$/)) {
      toast.error('Invalid UTR format. Must be 12-22 alphanumeric characters.');
      return;
    }
    if (whatsapp && !whatsapp.match(/^[0-9]{10,15}$/)) {
      toast.error('Please enter a valid WhatsApp number.');
      return;
    }
    if (!file) {
      toast.error('Please upload payment screenshot');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size must be less than 5MB');
      return;
    }
    
    setLoading(true);
    setLoadingStatus('Uploading and saving...');
    
    try {
      const formData = new FormData();
      formData.append('customer_name', name);
      formData.append('email', email);
      formData.append('whatsapp_number', whatsapp);
      formData.append('telegram_id', telegramId);
      formData.append('plan', plan);
      formData.append('utr', utr);
      formData.append('amount', amount.replace(/,/g, ''));
      formData.append('file', file);
      
      const res = await fetch('/api/subscribe', { method: 'POST', body: formData });
      const responseData = await res.json();
      
      if (!res.ok) {
        throw new Error(responseData.error || 'Failed to submit payment');
      }

      setLoadingStatus('Redirecting to WhatsApp...');
      setSubmitted(true);
      toast.success('Payment submitted securely!');
      
      const submissionId = responseData.id ? responseData.id.split('-')[0] : Math.floor(Math.random() * 100000);
      const planNameMap: Record<string, string> = { monthly: 'Monthly', sixmonth: 'Pro 6 Month', annual: 'Elite Annual' };
      const formattedPlan = planNameMap[plan] || plan;
      
      const waNumber = '919106713107';
      const rawMessage = `🔔 *New Payment Submission — The Capital Guru*\n\n📋 *Submission ID:* #${submissionId}\n\n👤 *Name:* ${name}\n📧 *Email:* ${email}\n📱 *WhatsApp:* ${whatsapp || 'Not provided'}\n📲 *Telegram ID:* ${telegramId}\n\n💳 *Plan:* ${formattedPlan} (₹${amount})\n🔑 *UTR Number:* ${utr}\n\nPlease verify and approve or reject on the admin panel.`;
      
      const whatsappUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(rawMessage)}`;
      
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
      }, 1000);
      
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit payment');
    } finally {
      setLoading(false);
      setLoadingStatus('');
    }
  };

  if (submitted) {
    return (
      <div className="bg-bg-card border-l-4 border-green-500 rounded-r-xl p-8 shadow-lg mt-8 text-center animate-in fade-in zoom-in duration-500">
        <h3 className="text-2xl font-serif font-bold text-green-500 mb-4">Payment Submitted!</h3>
        <p className="text-text-muted mb-8 leading-relaxed">
          Redirecting you to WhatsApp to complete verification...
        </p>
        <a
          href="https://wa.me/919106713107"
          target="_blank"
          rel="noreferrer"
          className="inline-block outline-none text-center text-[#000000] bg-gradient-to-r from-gold to-[#A07828] w-full px-6 py-3 rounded-md transition-all font-bold hover:shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:-translate-y-0.5"
        >
          Open WhatsApp Manually
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-bg-card border border-border rounded-xl p-6 md:p-8 mt-8 shadow-xl relative overflow-hidden group hover:border-gold/30 transition-colors">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(201,168,76,0.05),_transparent_50%)] pointer-events-none" />
      <h3 className="text-xl font-bold text-text-primary mb-6 border-b border-border/50 pb-4 relative">Complete Verification</h3>
      
      <div className="space-y-5 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Full Name *</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full bg-bg-primary border border-border rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:border-gold transition-colors" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Email Address *</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full bg-bg-primary border border-border rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:border-gold transition-colors" placeholder="john@example.com" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">WhatsApp Number (Optional)</label>
            <input type="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="w-full bg-bg-primary border border-border rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:border-gold transition-colors" placeholder="e.g. 9876543210" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">Telegram ID / Username *</label>
            <input type="text" value={telegramId} onChange={(e) => setTelegramId(e.target.value)} required className="w-full bg-bg-primary border border-border rounded-md px-4 py-2.5 text-text-primary focus:outline-none focus:border-gold transition-colors" placeholder="@johndoe" />
          </div>
        </div>

        <div className="pt-2">
          <label className="block text-sm font-medium text-green-400 mb-1">12-Digit UTR Number *</label>
          <input
            type="text"
            value={utr}
            onChange={(e) => setUtr(e.target.value)}
            required
            className="w-full bg-bg-primary border border-green-500/30 rounded-md px-4 py-3 text-text-primary focus:outline-none focus:border-green-500 transition-colors font-mono tracking-wider"
            placeholder="e.g. 312345678901"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-text-muted mb-1">Payment Screenshot *</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            required
            className="w-full bg-bg-primary border border-border rounded-md px-4 py-3 text-text-primary file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-gold/10 file:text-gold hover:file:bg-gold/20 cursor-pointer"
          />
        </div>

        <button
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 py-4 px-4 rounded-md shadow-[0_0_15px_rgba(201,168,76,0.3)] text-lg font-bold text-[#000000] bg-gradient-to-r from-gold to-[#A07828] hover:shadow-[0_0_25px_rgba(201,168,76,0.4)] transition-all disabled:opacity-50 mt-6"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{loadingStatus}</span>
            </>
          ) : (
            'Verify via WhatsApp'
          )}
        </button>
      </div>
    </form>
  );
}
