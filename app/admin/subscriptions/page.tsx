'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { 
  CheckCircle2, 
  XCircle, 
  Search, 
  Clock, 
  ExternalLink, 
  Copy,
  Plus
} from 'lucide-react';
import toast from 'react-hot-toast';
import Image from 'next/image';

interface Subscription {
  id: string;
  user_id: string;
  plan_name: string;
  amount: number;
  utr_number: string;
  full_name: string;
  email: string;
  whatsapp_number: string;
  telegram_id: string;
  status: 'pending' | 'active' | 'rejected' | 'expired';
  created_at: string;
}

export default function SubscriptionsAdminPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'active' | 'rejected'>('pending');
  const [selectedSub, setSelectedSub] = useState<Subscription | null>(null);
  const [showModal, setShowModal] = useState<'approve' | 'reject' | null>(null);
  const [telegramLink, setTelegramLink] = useState('');
  const [rejectionReason, setRejectionReason] = useState('');
  const [actionLoading, setActionLoading] = useState(false);

  const supabase = createClient();

  const fetchSubscriptions = useCallback(async () => {
    setLoading(true);
    let query = supabase
      .from('subscriptions')
      .select('*')
      .order('created_at', { ascending: false });

    if (filter !== 'all') {
      query = query.eq('status', filter);
    }

    const { data, error } = await query;

    if (error) {
      toast.error('Failed to load subscriptions');
      console.error(error);
    } else {
      setSubscriptions(data || []);
    }
    setLoading(false);
  }, [filter, supabase]);

  useEffect(() => {
    fetchSubscriptions();
  }, [fetchSubscriptions]);

  const handleAction = async (action: 'approve' | 'reject') => {
    if (!selectedSub) return;
    
    setActionLoading(true);
    try {
      // Trigger update and email via API
      const response = await fetch('/api/admin/payment-action', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          id: selectedSub.id,
          email: selectedSub.email,
          plan: selectedSub.plan_name,
          telegramLink: action === 'approve' ? telegramLink : undefined,
          reason: action === 'reject' ? rejectionReason : undefined
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Action failed');
      }

      toast.success(`Subscription ${action}d successfully`);
      setShowModal(null);
      setSelectedSub(null);
      fetchSubscriptions();
    } catch (error: any) {
      toast.error(error.message || `Failed to ${action} subscription`);
    } finally {
      setActionLoading(false);
    }
  };

  const filteredSubs = subscriptions.filter(sub => 
    sub.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    sub.email?.toLowerCase().includes(search.toLowerCase()) ||
    sub.utr_number?.includes(search)
  );

  return (
    <div className="max-w-7xl mx-auto pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-text-primary mb-2 tracking-tight">Manual Verification Desk</h1>
          <p className="text-text-muted text-sm uppercase tracking-widest font-medium">Verify UTR numbers and approve access</p>
        </div>
        
        <div className="flex bg-bg-card border border-border rounded-lg p-1">
          {(['pending', 'active', 'rejected', 'all'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${
                filter === f ? 'bg-gold text-black shadow-lg' : 'text-text-muted hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-bg-card border border-border rounded-xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-border bg-bg-primary/30 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim" />
            <input
              type="text"
              placeholder="Search by name, email or UTR..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-bg-primary/50 border border-border rounded-md pl-10 pr-4 py-2 text-sm text-text-primary focus:outline-none focus:border-gold transition-colors"
            />
          </div>
          <button 
            onClick={fetchSubscriptions}
            className="p-2 bg-gold/10 text-gold rounded-md hover:bg-gold/20 transition-colors"
          >
            <Plus className="w-5 h-5 rotate-45" /> {/* Just refresh icon feel */}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-bg-primary/50 border-b border-border">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-text-muted">User Detail</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-text-muted">Payment Intel</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-text-muted">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-text-muted">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-20 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <div className="w-10 h-10 border-2 border-gold/20 border-t-gold rounded-full animate-spin" />
                      <span className="text-sm font-bold text-gold uppercase tracking-widest">Scanning Database...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredSubs.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-20 text-center text-text-muted font-mono italic">
                    NO MATCHING RECORDS FOUND IN TERMINAL
                  </td>
                </tr>
              ) : (
                filteredSubs.map((sub) => (
                  <tr key={sub.id} className="hover:bg-gold/5 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-text-primary mb-1">{sub.full_name || 'Anonymous Strategist'}</div>
                      <div className="text-xs text-text-muted mb-1 flex items-center gap-1.5">
                        {sub.email}
                        <button onClick={() => { navigator.clipboard.writeText(sub.email); toast.success('Email copied'); }} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Copy className="w-3 h-3 hover:text-gold" />
                        </button>
                      </div>
                      <div className="text-[10px] text-text-dim uppercase tracking-wider flex items-center gap-1.5">
                        WA: {sub.whatsapp_number || 'N/A'} | TG: {sub.telegram_id || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold px-2 py-0.5 bg-gold/10 text-gold border border-gold/20 rounded uppercase">
                          {sub.plan_name}
                        </span>
                        <span className="font-mono text-sm text-text-primary">₹{sub.amount.toLocaleString()}</span>
                      </div>
                      <div className="text-xs font-mono text-gold flex items-center gap-2">
                        UTR: {sub.utr_number}
                        <button onClick={() => { navigator.clipboard.writeText(sub.utr_number); toast.success('UTR copied'); }} className="opacity-0 group-hover:opacity-100 transition-opacity">
                          <Copy className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        sub.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500 border border-yellow-500/20' :
                        sub.status === 'active' ? 'bg-green/10 text-green border border-green/20' :
                        'bg-red/10 text-red border border-red/20'
                      }`}>
                        {sub.status === 'pending' && <Clock className="w-3 h-3" />}
                        {sub.status === 'active' && <CheckCircle2 className="w-3 h-3" />}
                        {sub.status === 'rejected' && <XCircle className="w-3 h-3" />}
                        {sub.status}
                      </div>
                      <div className="text-[10px] text-text-dim mt-1">
                        {new Date(sub.created_at).toLocaleDateString()} {new Date(sub.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {sub.status === 'pending' ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { setSelectedSub(sub); setShowModal('approve'); }}
                            className="p-2 bg-green/10 text-green rounded-md hover:bg-green hover:text-black transition-all"
                            title="Approve"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => { setSelectedSub(sub); setShowModal('reject'); }}
                            className="p-2 bg-red/10 text-red rounded-md hover:bg-red hover:text-black transition-all"
                            title="Reject"
                          >
                            <XCircle className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button className="text-[10px] font-bold uppercase tracking-wider text-text-muted hover:text-gold flex items-center gap-1">
                          View Log <ExternalLink className="w-3 h-3" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Approve Modal */}
      {showModal === 'approve' && selectedSub && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-bg-card border border-gold/50 rounded-2xl w-full max-w-md p-8 shadow-[0_0_50px_rgba(201,168,76,0.3)] animate-in fade-in zoom-in duration-300">
            <h3 className="text-2xl font-serif font-bold text-text-primary mb-2 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-green" /> Approve Access
            </h3>
            <p className="text-text-muted text-sm mb-6">Verify UTR {selectedSub.utr_number} for {selectedSub.full_name}.</p>
            
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Telegram Invite Link</label>
                <input
                  type="url"
                  placeholder="https://t.me/invite/..."
                  value={telegramLink}
                  onChange={(e) => setTelegramLink(e.target.value)}
                  className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-gold transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                disabled={actionLoading || !telegramLink}
                onClick={() => handleAction('approve')}
                className="w-full bg-gold hover:opacity-90 text-black font-bold py-3 rounded-lg shadow-lg disabled:opacity-50 transition-all"
              >
                {actionLoading ? 'Activating Account...' : 'Confirm Approval & Send Mail'}
              </button>
              <button
                onClick={() => { setShowModal(null); setSelectedSub(null); }}
                className="w-full border border-border hover:bg-bg-elevated text-text-primary font-bold py-3 rounded-lg transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {showModal === 'reject' && selectedSub && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-bg-card border border-red/50 rounded-2xl w-full max-w-md p-8 shadow-[0_0_50px_rgba(239,68,68,0.2)] animate-in fade-in zoom-in duration-300">
            <h3 className="text-2xl font-serif font-bold text-text-primary mb-2 flex items-center gap-2">
              <XCircle className="w-6 h-6 text-red" /> Reject Payment
            </h3>
            <p className="text-text-muted text-sm mb-6">Provide reason for UTR {selectedSub.utr_number}.</p>
            
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Rejection Reason</label>
                <textarea
                  placeholder="Invalid UTR, Payment not received, etc."
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  rows={4}
                  className="w-full bg-bg-primary border border-border rounded-lg px-4 py-3 text-sm text-text-primary focus:outline-none focus:border-gold transition-all resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <button
                disabled={actionLoading || !rejectionReason}
                onClick={() => handleAction('reject')}
                className="w-full bg-red text-white font-bold py-3 rounded-lg shadow-lg disabled:opacity-50 transition-all hover:bg-red-600"
              >
                {actionLoading ? 'Updating System...' : 'Confirm Rejection'}
              </button>
              <button
                onClick={() => { setShowModal(null); setSelectedSub(null); }}
                className="w-full border border-border hover:bg-bg-elevated text-text-primary font-bold py-3 rounded-lg transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
