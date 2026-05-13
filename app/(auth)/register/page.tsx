'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import toast from 'react-hot-toast';
import { motion } from 'motion/react';
import { ShieldCheck, Zap, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const fullName = formData.get('fullName') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const confirmPassword = formData.get('confirmPassword') as string;
    
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      setLoading(false);
      return;
    }
    
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          },
          emailRedirectTo: `${window.location.origin}/api/auth/callback`
        }
      });
      
      if (error) throw error;
      
      // Send welcome email (pre-verification)
      await fetch('/api/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'welcome',
          email: email
        })
      });

      toast.success('Access Request Received. Check your email.');
      router.push('/login');
    } catch (error: any) {
      toast.error(error.message || 'Verification system error');
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    { icon: <Zap className="w-5 h-5 text-gold" />, title: "Index Alpha", desc: "BankNifty & Nifty 50 institutional setups." },
    { icon: <ShieldCheck className="w-5 h-5 text-gold" />, title: "Risk Safeguards", desc: "Hard Stop-Loss discipline & capital protection." },
    { icon: <Globe className="w-5 h-5 text-gold" />, title: "Expiry Intel", desc: "Exclusive logic for Zero-to-Hero expiry plays." },
  ];

  return (
    <div className="min-h-screen bg-bg-primary flex flex-col lg:flex-row relative overflow-hidden">
      {/* Visual Side (Desktop only) */}
      <div className="hidden lg:flex lg:w-1/2 bg-black relative flex-col justify-between p-16 border-r border-border overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent" />
          <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle, #C9A84C 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>

        <div className="relative z-10">
          <Link href="/">
            <Image 
              src="https://i.ibb.co/VYPsL1JQ/122151.png" 
              alt="The Capital Guru" 
              width={48} 
              height={48} 
              className="w-12 h-12 object-contain" 
              referrerPolicy="no-referrer" 
            />
          </Link>
          <div className="mt-24 max-w-md">
            <h2 className="text-4xl font-serif font-bold text-text-primary leading-tight mb-6 tracking-tight">
              Master the Indian <span className="text-gold">F&amp;O Markets</span>
            </h2>
            <p className="text-text-muted text-lg leading-relaxed mb-12">
              The Capital Guru provides institutional-grade intelligence for traders who value precision, discipline, and high-conviction setups.
            </p>

            <div className="space-y-8">
              {benefits.map((b, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.3 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center flex-shrink-0 group hover:scale-110 transition-transform">
                    {b.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-text-primary mb-1 tracking-wide">{b.title}</h4>
                    <p className="text-sm text-text-muted">{b.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-bg-secondary flex items-center justify-center overflow-hidden">
                  <Image src={`https://picsum.photos/seed/${i+40}/32/32`} alt="Trader" width={32} height={32} />
                </div>
              ))}
            </div>
            <p className="text-xs text-text-muted font-medium">
              Joined by <span className="text-gold font-bold">4,800+</span> serious Indian traders
            </p>
          </div>
        </div>
      </div>

      {/* Form Side */}
      <div className="flex-1 flex flex-col justify-center p-6 md:p-12 lg:p-24 relative overflow-y-auto">
        <div className="absolute inset-0 lg:hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_rgba(201,168,76,0.1),_transparent_50%)]" />
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md mx-auto relative z-10"
        >
          <div className="mb-10 lg:hidden text-center">
            <Link href="/" className="inline-block mb-6">
              <Image 
                src="https://i.ibb.co/VYPsL1JQ/122151.png" 
                alt="The Capital Guru" 
                width={56} 
                height={56} 
                className="w-14 h-14 object-contain" 
                referrerPolicy="no-referrer" 
              />
            </Link>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-serif font-bold text-text-primary mb-2">Request Access</h2>
            <p className="text-text-muted text-sm tracking-wide">Join our elite circle of disciplined strategists.</p>
          </div>

          <div className="bg-bg-card/50 backdrop-blur-xl border border-border rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <form className="space-y-5" onSubmit={handleRegister}>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Full Name</label>
                <input
                  name="fullName"
                  type="text"
                  required
                  className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all placeholder:text-text-muted/30"
                  placeholder="Mahir Shah"
                />
              </div>
              
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Login Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all placeholder:text-text-muted/30"
                  placeholder="mahir@thecapitalguru.net"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Security Key</label>
                  <input
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all placeholder:text-text-muted/30"
                    placeholder="••••••••"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Confirmation</label>
                  <input
                    name="confirmPassword"
                    type="password"
                    required
                    minLength={8}
                    className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all placeholder:text-text-muted/30"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">WhatsApp (Optional)</label>
                <input
                  name="phone"
                  type="tel"
                  className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 text-text-primary focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/50 transition-all placeholder:text-text-muted/30"
                  placeholder="+91..."
                />
              </div>

              <div className="flex items-start bg-gold/5 p-4 rounded-lg border border-gold/10">
                <div className="flex items-center h-5">
                  <input
                    id="terms"
                    name="terms"
                    type="checkbox"
                    required
                    className="h-4 w-4 rounded border-gold/30 bg-bg-primary text-gold focus:ring-gold accent-gold"
                  />
                </div>
                <div className="ml-3 text-[11px] leading-relaxed">
                  <label htmlFor="terms" className="text-text-muted">
                    I agree to the <Link href="/terms" className="text-gold hover:underline font-bold">Institutional Terms</Link> and understand signals are for educational purposes. <span className="text-gold/50">SEBI registration not held.</span>
                  </label>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full group flex items-center justify-center gap-2 py-4 px-4 border border-transparent rounded-lg shadow-[0_0_20px_rgba(201,168,76,0.15)] text-sm font-bold text-black bg-gradient-to-r from-gold via-[#E8C96D] to-gold hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold focus:ring-offset-bg-card transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                       <span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                       Processing...
                    </span>
                  ) : (
                    <>
                      Secure Access Request
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-8 pt-8 border-t border-border">
              <p className="text-center text-sm text-text-muted">
                Already have an account?{' '}
                <Link href="/login" className="font-bold text-gold hover:text-white transition-colors underline underline-offset-4">
                  Log in to Terminal
                </Link>
              </p>
            </div>
          </div>

          {/* Institutional Compliance */}
          <div className="mt-12 flex items-center justify-center gap-6 opacity-30 grayscale pointer-events-none">
             <div className="flex items-center gap-1.5 grayscale">
                <CheckCircle2 className="w-3.5 h-3.5 text-gold" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Compliance</span>
              </div>
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">Standards</span>
              </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
