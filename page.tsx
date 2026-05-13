'use client';

import { useState } from 'react';
import { Mail, MessageCircle, Phone, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitted(true);
      toast.success('Message sent successfully!');
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-24 bg-bg-primary min-h-screen relative overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_20%,_rgba(201,168,76,0.05),_transparent_40%)] pointer-events-none" />
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-text-primary mb-16 text-center tracking-tight">
          Institutional <span className="text-gold">Support</span>
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="bg-bg-card border border-border p-8 rounded-xl flex items-start gap-6 hover:border-gold/50 transition-all group shadow-lg">
              <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Mail className="w-7 h-7 text-gold" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Corporate Correspondence</h3>
                <a href="mailto:mahir@thecapitalguru.net" className="text-text-muted hover:text-gold transition-colors text-lg">mahir@thecapitalguru.net</a>
                <p className="text-sm text-text-dim mt-3 leading-relaxed">For general inquiries, strategic partnerships, and institutional desk access.</p>
              </div>
            </div>

            <div className="bg-bg-card border border-border p-8 rounded-xl flex items-start gap-6 hover:border-gold/50 transition-all group shadow-lg">
              <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-7 h-7 text-gold" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Direct Intel Desk</h3>
                <a href="https://t.me/TheCapitalGuruSupport" target="_blank" rel="noreferrer" className="text-text-muted hover:text-gold transition-colors text-lg">@TheCapitalGuruSupport</a>
                <p className="text-sm text-text-dim mt-3 leading-relaxed">High-priority technical assistance and real-time terminal troubleshooting via Telegram.</p>
              </div>
            </div>

            <div className="bg-bg-card border border-border p-8 rounded-xl flex items-start gap-6 hover:border-gold/50 transition-all group shadow-lg">
              <div className="w-14 h-14 bg-gold/10 rounded-lg flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Phone className="w-7 h-7 text-gold" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-2">Verification Hotline</h3>
                <a href="https://wa.me/919106713107" target="_blank" rel="noreferrer" className="text-text-muted hover:text-gold transition-colors text-lg">+91 9106713107</a>
                <p className="text-sm text-text-dim mt-3 leading-relaxed font-medium">Payment verification & manual onboarding.<br/><span className="text-gold/60">Mon-Fri: 9:00 AM - 6:00 PM IST</span></p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="bg-bg-card border border-border rounded-2xl p-8 lg:p-10 shadow-2xl relative">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center py-12 text-center animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-green/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-text-primary mb-3">Transmission Received</h3>
                <p className="text-text-muted max-w-xs mx-auto">Our analysts have received your message and will respond within 24 business hours.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-gold font-bold hover:text-white transition-colors uppercase tracking-widest text-xs"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h3 className="text-2xl font-serif font-bold text-text-primary mb-2">Secure Inquiry</h3>
                <p className="text-text-muted text-sm mb-8">All communications are encrypted and private.</p>
                
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Identify As</label>
                      <input 
                        required
                        type="text" 
                        placeholder="Full Name"
                        className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 focus:border-gold focus:ring-1 focus:ring-gold/50 focus:outline-none text-text-primary transition-all" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="institutional@domain.com"
                        className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 focus:border-gold focus:ring-1 focus:ring-gold/50 focus:outline-none text-text-primary transition-all" 
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Inquiry Category</label>
                    <select className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 focus:border-gold focus:ring-1 focus:ring-gold/50 focus:outline-none text-text-primary transition-all appearance-none cursor-pointer">
                      <option>Payment Verification</option>
                      <option>Institutional Access</option>
                      <option>Technical Strategy Discussion</option>
                      <option>Affiliate Partnership</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-text-muted mb-2">Message</label>
                    <textarea 
                      required
                      rows={4} 
                      placeholder="Detail your request here..."
                      className="w-full bg-bg-primary/50 border border-border rounded-lg px-4 py-3 focus:border-gold focus:ring-1 focus:ring-gold/50 focus:outline-none text-text-primary transition-all resize-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-gold hover:opacity-90 disabled:opacity-50 text-black font-bold py-4 rounded-lg transition-all mt-4 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(201,168,76,0.2)]"
                  >
                    {loading ? (
                      <>
                        <span className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                        Transmitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Execute Dispatch
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
