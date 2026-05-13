'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { KeyRound, ShieldCheck, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase.auth.updateUser({ password });

      if (error) throw error;

      // Send confirmation email
      const { data: { user } } = await supabase.auth.getUser();
      if (user?.email) {
        await fetch('/api/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            type: 'password_changed',
            email: user.email
          })
        });
      }

      toast.success('Security key updated successfully');
      router.push('/login');
    } catch (error: any) {
      toast.error(error.message || 'Failed to update security key');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold/5 blur-[120px] rounded-full" />

      <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-3">Re-establish <span className="text-gold">Access</span></h1>
          <p className="text-text-muted text-sm px-4">
            Initialize a new high-encryption security key for your Terminal access.
          </p>
        </div>

        <div className="bg-bg-card border border-border p-8 rounded-2xl shadow-2xl">
          <form onSubmit={handleUpdatePassword} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-3">New Security Key</label>
              <div className="relative">
                <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                <input
                  required
                  type="password"
                  placeholder="Min. 8 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-bg-primary/50 border border-border rounded-lg pl-12 pr-4 py-4 text-sm text-text-primary focus:border-gold focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-3">Confirm Key</label>
              <div className="relative">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
                <input
                  required
                  type="password"
                  placeholder="Repeat new key"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full bg-bg-primary/50 border border-border rounded-lg pl-12 pr-4 py-4 text-sm text-text-primary focus:border-gold focus:outline-none transition-all"
                />
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full group flex items-center justify-center gap-2 py-4 border border-transparent rounded-lg shadow-[0_0_20px_rgba(201,138,76,0.15)] text-sm font-bold text-black bg-gold hover:opacity-95 transition-all disabled:opacity-50 uppercase tracking-widest"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                'Finalize Security Update'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
