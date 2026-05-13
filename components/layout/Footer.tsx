import Link from 'next/link';
import Image from 'next/image';
import { Mail, MessageCircle, Phone, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-bg-card border-t border-gold/20 pt-16 pb-8 relative overflow-hidden">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Image 
                src="https://i.ibb.co/VYPsL1JQ/122151.png" 
                alt="The Capital Guru Monogram" 
                width={32} 
                height={32} 
                className="w-8 h-8 object-contain rounded-sm" 
                referrerPolicy="no-referrer" 
              />
              <span className="font-serif text-xl font-bold tracking-wider uppercase text-text-primary">
                The Capital Guru
              </span>
            </div>
            <p className="text-text-muted mb-6 max-w-sm">
              Providing mathematically-superior advantage to a limited cohort of 4,800+ elite institutional-grade members since 2021.
            </p>
            <div className="flex flex-col gap-3 text-sm text-text-muted">
              <a href="mailto:mahir@thecapitalguru.net" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Mail className="w-4 h-4" /> mahir@thecapitalguru.net
              </a>
              <a href="https://t.me/TheCapitalGuruSupport" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
                <MessageCircle className="w-4 h-4" /> @TheCapitalGuruSupport
              </a>
              <a href="https://wa.me/919106713107" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Phone className="w-4 h-4" /> +91 9106713107 (WhatsApp)
              </a>
              <a href="https://instagram.com/thecapitalguruglobal" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-gold transition-colors">
                <Instagram className="w-4 h-4" /> @thecapitalguruglobal
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold text-text-primary mb-6">Quick Links</h4>
            <ul className="flex flex-col gap-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Pricing', path: '/pricing' },
                { name: 'Client Portal', path: '/login' },
                { name: 'About Us', path: '/about' },
                { name: 'Market Blogs', path: '/blogs' }
              ].map(link => (
                <li key={link.name}>
                  <Link href={link.path} className="text-text-muted hover:text-gold transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-serif text-lg font-bold text-text-primary mb-6">Legal & Compliance</h4>
            <ul className="flex flex-col gap-3">
              {[
                { name: 'User Agreement', path: '/terms' },
                { name: 'SEBI Guidelines', path: '/sebi' },
                { name: 'Privacy Policy', path: '/privacy' },
                { name: 'Financial Disclaimer', path: '/disclaimer' },
                { name: 'NDA', path: '/nda' },
                { name: 'Refund Policy', path: '/refund-policy' }
              ].map(link => (
                <li key={link.name}>
                  <Link href={link.path} className="text-text-muted hover:text-gold transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-text-muted text-sm text-center md:text-left">
            © {new Date().getFullYear()} The Capital Guru. Dominating the Markets.
          </p>
          <p className="text-text-dim text-xs max-w-2xl text-center md:text-right">
            The Capital Guru is not SEBI-registered. All signals are for educational and informational purposes only. Trading in F&O involves substantial risk. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  );
}
