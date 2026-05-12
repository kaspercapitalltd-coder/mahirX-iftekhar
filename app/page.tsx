import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { ArrowRight, ShieldCheck, Zap, TrendingUp, BarChart3 } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-primary text-white">
      {/* Navbar placeholder */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-bg-primary/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <BrandLogo size={32} />
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-text-muted">
          <Link href="/pricing" className="hover:text-gold transition-colors">Pricing</Link>
          <Link href="/blogs" className="hover:text-gold transition-colors">Insights</Link>
          <Link href="/about" className="hover:text-gold transition-colors">Institutional</Link>
        </div>
        <Link 
          href="/login" 
          className="bg-gold px-6 py-2 rounded-lg text-bg-primary font-bold text-sm hover:bg-gold-hover transition-all"
        >
          Login
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 max-w-7xl mx-auto text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_center,_rgba(201,168,76,0.1),_transparent_70%)] pointer-events-none" />
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/20 bg-gold/5 text-gold text-xs font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <ShieldCheck className="w-4 h-4" /> Trusted by 5,000+ Institutional Traders
        </div>
        
        <h1 className="text-5xl md:text-8xl font-serif font-bold mb-8 leading-[0.9] tracking-tight">
          Precision Trading <br />
          <span className="text-gold italic">Redefined.</span>
        </h1>
        
        <p className="text-text-muted text-lg md:text-xl max-w-3xl mx-auto mb-12 leading-relaxed">
          The Capital Guru provides elite F&O trading intelligence for the Indian market. Get real-time data, institutional signals, and strategic analysis.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link 
            href="/pricing" 
            className="w-full sm:w-auto bg-gold text-bg-primary px-10 py-5 rounded-xl font-bold text-lg hover:scale-105 transition-all gold-glow inline-flex items-center justify-center gap-3"
          >
            Access Elite Signals <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="/blogs" 
            className="w-full sm:w-auto border border-white/10 hover:border-gold/30 px-10 py-5 rounded-xl font-bold text-lg transition-all inline-flex items-center justify-center gap-3"
          >
            Read Market Insights
          </Link>
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="py-20 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <div className="text-4xl font-serif font-bold text-gold mb-2">₹500Cr+</div>
            <div className="text-xs text-text-muted uppercase tracking-widest font-bold">Volume Analyzed Daily</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-gold mb-2">92%</div>
            <div className="text-xs text-text-muted uppercase tracking-widest font-bold">Accuracy in Trend Detection</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-gold mb-2">15k+</div>
            <div className="text-xs text-text-muted uppercase tracking-widest font-bold">Prop Traders Community</div>
          </div>
          <div>
            <div className="text-4xl font-serif font-bold text-gold mb-2">24/7</div>
            <div className="text-xs text-text-muted uppercase tracking-widest font-bold">Expert Support Reach</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <BrandLogo size={40} className="mb-6" />
            <p className="text-text-muted max-w-sm mb-8">
              The elite institutional-grade trading intelligence platform for professional Indian F&O traders.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Platform</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><Link href="/pricing" className="hover:text-gold transition-colors">Pricing Plans</Link></li>
              <li><Link href="/blogs" className="hover:text-gold transition-colors">Market Insights</Link></li>
              <li><Link href="/dashboard" className="hover:text-gold transition-colors">Member Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Legal</h4>
            <ul className="space-y-4 text-sm text-text-muted">
              <li><Link href="/sebi" className="hover:text-gold transition-colors">SEBI Disclaimer</Link></li>
              <li><Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] text-text-dim text-center md:text-left">
          <div>© 2024 THE CAPITAL GURU. All rights reserved.</div>
          <div className="max-w-md italic">
            "The Capital Guru is not SEBI-registered. All signals are for educational and informational purposes only."
          </div>
        </div>
      </footer>
    </div>
  );
}
