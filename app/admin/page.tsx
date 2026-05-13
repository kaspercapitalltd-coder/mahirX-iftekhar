'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Users, CreditCard, Activity, CopyX, TrendingUp } from 'lucide-react';

export default function AdminPage() {
  const [stats, setStats] = useState({
    pending: 0,
    active: 0,
    revenue: 0,
    expiring: 0
  });
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      
      // Fetch pending
      const { count: pendingCount } = await supabase
        .from('subscriptions')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'pending');

      // Fetch active
      const { count: activeCount } = await supabase
        .from('subscriptions')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active');

      // Fetch revenue
      const { data: revenueData } = await supabase
        .from('subscriptions')
        .select('amount')
        .eq('status', 'active');
      
      const totalRevenue = revenueData?.reduce((sum, item) => sum + Number(item.amount), 0) || 0;

      // Fetch expiring (next 7 days)
      const sevenDaysFromNow = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
      const { count: expiringCount } = await supabase
        .from('subscriptions')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'active')
        .lte('ends_at', sevenDaysFromNow);

      setStats({
        pending: pendingCount || 0,
        active: activeCount || 0,
        revenue: totalRevenue,
        expiring: expiringCount || 0
      });
      setLoading(false);
    };

    fetchStats();
  }, [supabase]);

  return (
    <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-8 border-b border-border pb-6">
        <div className="w-12 h-12 bg-gold/10 rounded-xl flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-gold" />
        </div>
        <div>
          <h1 className="text-3xl font-serif font-bold text-text-primary tracking-tight">
            Institutional Pulse
          </h1>
          <p className="text-text-muted text-xs uppercase tracking-widest font-medium">Real-time platform metrics</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-bg-card p-6 rounded-xl border border-border shadow-lg hover:border-gold/30 transition-all">
          <div className="text-text-muted text-[10px] font-bold uppercase tracking-wider mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2"><CreditCard className="w-3.5 h-3.5 text-gold" /> Pending Approvals</span>
            {loading && <div className="w-3 h-3 border border-gold/20 border-t-gold rounded-full animate-spin" />}
          </div>
          <div className="text-4xl font-serif font-bold text-gold">
            {loading ? '...' : stats.pending}
          </div>
          <div className="mt-2 text-[10px] text-text-dim">Action required soon</div>
        </div>
        
        <div className="bg-bg-card p-6 rounded-xl border border-border shadow-lg hover:border-gold/30 transition-all">
          <div className="text-text-muted text-[10px] font-bold uppercase tracking-wider mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2"><Users className="w-3.5 h-3.5 text-green" /> Active Subs</span>
            {loading && <div className="w-3 h-3 border border-green/20 border-t-green rounded-full animate-spin" />}
          </div>
          <div className="text-4xl font-serif font-bold text-green">
            {loading ? '...' : stats.active.toLocaleString()}
          </div>
          <div className="mt-2 text-[10px] text-text-dim">Total active capital users</div>
        </div>
        
        <div className="bg-bg-card p-6 rounded-xl border border-border shadow-lg hover:border-gold/30 transition-all">
          <div className="text-text-muted text-[10px] font-bold uppercase tracking-wider mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2"><Activity className="w-3.5 h-3.5 text-blue-400" /> Revenue (Gross)</span>
            {loading && <div className="w-3 h-3 border border-blue-400/20 border-t-blue-400 rounded-full animate-spin" />}
          </div>
          <div className="text-4xl font-serif font-bold text-text-primary">
            {loading ? '...' : `₹${(stats.revenue / 100000).toFixed(1)}L`}
          </div>
          <div className="mt-2 text-[10px] text-text-dim font-mono">Gross verification approved</div>
        </div>

        <div className="bg-bg-card p-6 rounded-xl border border-border shadow-lg hover:border-gold/30 transition-all">
          <div className="text-text-muted text-[10px] font-bold uppercase tracking-wider mb-4 flex items-center justify-between">
            <span className="flex items-center gap-2"><CopyX className="w-3.5 h-3.5 text-red" /> At Risk &lt; 7d</span>
            {loading && <div className="w-3 h-3 border border-red/20 border-t-red rounded-full animate-spin" />}
          </div>
          <div className="text-4xl font-serif font-bold text-red">
            {loading ? '...' : stats.expiring}
          </div>
          <div className="mt-2 text-[10px] text-text-dim">Subscriptions near expiry</div>
        </div>
      </div>
      
      <div className="bg-bg-card border border-border rounded-2xl p-8 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <h2 className="text-2xl font-serif font-bold mb-6 text-text-primary flex items-center gap-2">
           Internal Operations
        </h2>
        <div className="flex flex-wrap gap-4">
           <a href="/admin/subscriptions" className="bg-gold hover:opacity-90 text-[#000000] font-bold px-8 py-3 rounded-lg shadow-lg transition-all uppercase tracking-widest text-xs">
             Launch Verification Desk
           </a>
           <button className="bg-bg-elevated border border-border hover:border-gold px-8 py-3 rounded-lg text-text-primary font-bold shadow-lg transition-all uppercase tracking-widest text-xs">
             Global Terminal Dispatch
           </button>
        </div>
      </div>
    </div>
  );
}
