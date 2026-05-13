'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { LayoutDashboard, CreditCard, User, History, LogOut, Menu, X, ShieldCheck } from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session: currentSession } } = await supabase.auth.getSession();
      if (!currentSession) {
        router.push('/login');
      } else {
        setSession(currentSession);
      }
      setLoading(false);
    };
    checkSession();
  }, [supabase, router]);

  const navItems = [
    { name: 'Terminal Dashboard', icon: <LayoutDashboard className="w-4 h-4" />, path: '/dashboard' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0B] flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#0A0A0B] pt-20">
      {/* Mobile Header */}
      <div className="md:hidden fixed top-20 left-0 right-0 z-40 bg-bg-card/80 backdrop-blur-md border-b border-border p-4 flex items-center justify-between">
        <span className="font-serif font-bold text-text-primary text-sm tracking-widest uppercase">Member Portal</span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-gold">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 pt-36 bg-black/95 animate-in fade-in duration-300">
          <div className="px-6 space-y-6">
            <div className="space-y-4">
              {navItems.map((item) => (
                <Link 
                  key={item.name} 
                  href={item.path} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-4 text-xl font-serif text-text-primary hover:text-gold transition-colors"
                >
                  <span className="p-3 bg-gold/10 rounded-lg text-gold">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="pt-8 border-t border-border/50">
              <form action="/auth/signout" method="post">
                <button className="flex items-center gap-4 text-xl font-serif text-red hover:bg-red/10 transition-colors w-full text-left">
                  <span className="p-3 bg-red/10 rounded-lg"><LogOut className="w-5 h-5" /></span>
                  Terminate Session
                </button>
              </form>
            </div>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-20 right-6 p-2 text-gold">
            <X className="w-8 h-8" />
          </button>
        </div>
      )}

      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex flex-col w-72 border-r border-border bg-bg-card h-[calc(100vh-80px)] fixed shadow-2xl">
        <div className="p-8 border-b border-border/50">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 bg-gold/10 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-gold" />
             </div>
             <div>
                <span className="block text-[10px] font-bold uppercase tracking-[0.2em] text-gold/60">Institutional</span>
                <span className="block font-serif text-sm font-bold text-text-primary">Member Portal</span>
             </div>
          </div>
        </div>
        
        <nav className="flex-1 py-8 px-6 space-y-2 relative">
           {navItems.map((item) => (
             <Link key={item.name} href={item.path} className="flex items-center gap-3 px-4 py-3 text-text-primary hover:text-gold hover:bg-gold/5 rounded-lg transition-all font-medium border-l-2 border-transparent hover:border-gold">
               {item.icon}
               <span className="text-sm tracking-wide">{item.name}</span>
             </Link>
           ))}
           
           <div className="absolute bottom-8 left-6 right-6 pt-8 border-t border-border/50">
             <form action="/auth/signout" method="post">
               <button className="w-full flex items-center gap-3 px-4 py-3 text-red hover:bg-red/5 rounded-lg transition-all font-medium border-l-2 border-transparent hover:border-red">
                 <LogOut className="w-4 h-4" />
                 <span className="text-sm tracking-wide">Log Out Terminal</span>
               </button>
             </form>
           </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-72 p-6 md:p-12 lg:p-16 relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full -translate-y-1/3 translate-x-1/3 pointer-events-none" />
        {children}
      </main>
    </div>
  );
}
