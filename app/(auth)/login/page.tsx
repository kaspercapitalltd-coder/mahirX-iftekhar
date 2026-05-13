'use client';

import { Suspense, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, ArrowRight, TrendingUp } from 'lucide-react';

function LoginForm() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createClient();
  const next = searchParams.get('next') || '/dashboard';

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      
      if (error) throw error;
      
      // Send login alert email
      fetch('/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'login_alert',
          email: email
        })
      }).catch(console.error);

      toast.success('Access Granted');
      router.push(next);
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || 'Invalid institutional credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleLogin}>
      <div>
        <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Registered Email</label>
        <div className="relative">
          <input
            name="email"
            type="email"
            required
            className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all placeholder:text-text-muted/30"
            placeholder="mahir@thecapitalguru.net"
          />
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-xs font-bold uppercase tracking-widest text-text-muted">Security Key</label>
          <Link href="/forgot-password" className="text-[10px] uppercase tracking-wider text-gold hover:text-white transition-colors">Recover Access</Link>
        </div>
        <div className="relative">
          <input
            name="password"
            type="password"
            required
            className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all placeholder:text-text-muted/30"
            placeholder="••••••••"
          />
        </div>
      </div>

      <div className="pt-2">
        <button
          type="submit"
          disabled={loading}
          className="w-full group flex items-center justify-center gap-2 py-4 px-4 border border-transparent rounded-lg shadow-[0_0_20px_rgba(201,168,76,0.15)] text-sm font-bold text-black bg-gradient-to-r from-gold via-[#E8C96D] to-gold hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold focus:ring-offset-bg-card transition-all disabled:opacity-50 uppercase tracking-widest"
        >
          {loading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
              Verifying...
            </span>
          ) : (
            <>
              Direct Access Terminal
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-bg-primary flex relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_20%,_rgba(201,168,76,0.05),_transparent_40%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_80%,_rgba(201,168,76,0.05),_transparent_40%)]" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'radial-gradient(circle, #C9A84C 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Header */}
          <div className="text-center mb-10">
            <Link href="/" className="inline-block mb-8">
              <div className="relative group">
                <div className="absolute -inset-2 bg-gold/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <Image 
                  src="https://i.ibb.co/VYPsL1JQ/122151.png" 
                  alt="The Capital Guru" 
                  width={64} 
                  height={64} 
                  className="relative w-16 h-16 object-contain" 
                  referrerPolicy="no-referrer" 
                />
              </div>
            </Link>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-text-primary tracking-tight mb-3">
              Institutional <span className="text-gold">Terminal</span>
            </h1>
            <p className="text-text-muted text-xs tracking-wide uppercase font-medium">
              India&apos;s Prime F&amp;O Intelligence Desk
            </p>
          </div>

          {/* Form Card */}
          <div className="relative group">
            {/* Outer Glow */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-gold/10 via-gold/20 to-gold/10 rounded-2xl blur-sm opacity-50 group-hover:opacity-75 transition-opacity" />
            
            <div className="relative bg-bg-card/80 backdrop-blur-xl border border-border rounded-2xl overflow-hidden shadow-2xl">
              <div className="p-8 sm:px-10">
                <Suspense fallback={<div className="h-48 flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold"></div></div>}>
                  <LoginForm />
                </Suspense>

                <div className="mt-8 pt-8 border-t border-border flex flex-col items-center gap-6">
                  <p className="text-sm text-text-muted">
                    New Strategist?{' '}
                    <Link href="/register" className="font-bold text-gold hover:text-white transition-colors underline underline-offset-4">
                      Request Access Token
                    </Link>
                  </p>
                  
                  {/* Trust Badges */}
                  <div className="flex items-center gap-6 opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                    <div className="flex items-center gap-1.5 grayscale">
                      <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Verified</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-bold">
                      <Lock className="w-3.5 h-3.5 text-gold" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Encrypted</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <TrendingUp className="w-3.5 h-3.5 text-gold" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Tier 1</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Footer Footer */}
          <p className="mt-12 text-center text-[10px] text-text-muted/50 uppercase tracking-[0.3em] font-medium leading-loose">
            The Capital Guru &copy; 2026 <br/> 
            Proprietary Trading Intelligence System
          </p>
        </motion.div>
      </div>

      {/* Decorative Side Visuals (Desktop only) */}
      <div className="hidden lg:block absolute top-12 left-12 opacity-20">
        <div className="font-serif text-gold text-lg tracking-widest uppercase">Precision.</div>
      </div>
      <div className="hidden lg:block absolute bottom-12 right-12 opacity-20">
        <div className="font-serif text-gold text-lg tracking-widest uppercase">Conviction.</div>
      </div>
    </div>
  );
}
