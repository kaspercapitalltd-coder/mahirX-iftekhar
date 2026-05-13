'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import { ShieldAlert } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login?next=/admin');
        return;
      }

      const { data } = await supabase
        .from('users')
        .select('is_admin')
        .eq('id', session.user.id)
        .single();

      setIsAdmin(!!data?.is_admin);
    };
    checkAdmin();
  }, [supabase, router]);

  if (isAdmin === null) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  if (isAdmin === false) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-bg-card border border-red/20 p-10 rounded-2xl text-center shadow-2xl">
          <ShieldAlert className="w-16 h-16 text-red mx-auto mb-6" />
          <h2 className="text-2xl font-serif font-bold text-text-primary mb-4">Access Denied</h2>
          <p className="text-text-muted mb-8 text-sm leading-relaxed">
            Your credentials do not have the required clearance level for the Institutional Terminal. Authorized personnel only.
          </p>
          <button 
            onClick={() => router.push('/dashboard')}
            className="w-full bg-gold text-black font-bold py-3 rounded-lg hover:opacity-90 transition-all uppercase tracking-widest text-xs"
          >
            Return to Personal Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0A0A0B] pt-20">
      <aside className="w-72 bg-bg-card border-r border-border p-8 hidden lg:block sticky top-20 h-[calc(100vh-80px)]">
        <div className="mb-10">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold/60 mb-4 px-3">Main Terminal</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-text-primary hover:text-gold hover:bg-gold/5 rounded-lg transition-all font-medium border-l-2 border-transparent hover:border-gold">
                <LayoutDashboard className="w-4 h-4" />
                Executive Summary
              </Link>
            </li>
            <li>
              <Link href="/admin/subscriptions" className="flex items-center gap-3 px-4 py-3 text-text-primary hover:text-gold hover:bg-gold/5 rounded-lg transition-all font-medium border-l-2 border-transparent hover:border-gold">
                <CreditCard className="w-4 h-4" />
                Verification Desk
              </Link>
            </li>
          </ul>
        </div>
        
        <div className="pt-10 border-t border-border/50">
          <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold/60 mb-4 px-3">System</h3>
          <form action="/auth/signout" method="post">
            <button className="w-full flex items-center gap-3 px-4 py-3 text-red hover:bg-red/5 rounded-lg transition-all font-medium border-l-2 border-transparent hover:border-red">
              <LogOut className="w-4 h-4" />
              Terminate Session
            </button>
          </form>
        </div>
      </aside>
      <div className="flex-1 p-6 md:p-12 relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
        {children}
      </div>
    </div>
  );
}

import { LayoutDashboard, CreditCard, LogOut } from 'lucide-react';
import Link from 'next/link';
