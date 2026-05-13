'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { Mail, ArrowLeft, Loader2, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const supabase = createClient();

  const handleResetRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;
      setSent(true);
      toast.success('Reset link sent to your email');
    } catch (error: any) {
      toast.error(error.message || 'Failed to send reset link');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full" />

      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-8">
            <h1 className="text-3xl font-serif font-bold text-text-primary tracking-tighter">
              THE CAPITAL <span className="text-gold">GURU</span>
            </h1>
          </Link>
          <h2 className="text-2xl font-serif font-bold text-text-primary mb-3">Forgot Security Key?</h2>
          <p className="text-text-muted text-sm px-4">
            Enter the email associated with your institutional account to receive a secure reset link.
          </p>
        </div>

        <div className="bg-bg-card border border-border p-8 rounded-2xl shadow-2xl relative">
          {sent ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-8 h-8 text-gold" />
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-2">Transmission Successful</h3>
              <p className="text-text-muted text-sm mb-8 leading-relaxed">
                Check your inbox at <span className="text-text-primary underline font-medium">{email}</span> for the encrypted reset link.
              </p>
              <Link
                href="/login"
                className="w-full flex items-center justify-center gap-2 py-4 px-4 bg-gold text-black rounded-lg font-bold hover:opacity-95 transition-all text-sm uppercase tracking-widest"
              >
                Return to Command Center
              </Link>
            </div>
          ) : (
            <form onSubmit={handleResetRequest} className="space-y-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-3">Verified Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                  <input
                    required
                    type="email"
                    placeholder="mahir@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-bg-primary/50 border border-border rounded-lg pl-12 pr-4 py-4 text-sm text-text-primary focus:border-gold focus:outline-none transition-all"
                  />
                </div>
              </div>

              <button
                disabled={loading}
                type="submit"
                className="w-full group flex items-center justify-center gap-2 py-4 border border-transparent rounded-lg shadow-[0_0_20px_rgba(201,168,76,0.15)] text-sm font-bold text-black bg-gold hover:opacity-95 transition-all disabled:opacity-50 uppercase tracking-widest"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  'Request Access Reset'
                )}
              </button>

              <div className="text-center mt-6">
                <Link href="/login" className="inline-flex items-center gap-2 text-xs font-bold text-text-dim hover:text-gold transition-colors uppercase tracking-widest">
                  <ArrowLeft className="w-3 h-3" />
                  Back to Terminal
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
