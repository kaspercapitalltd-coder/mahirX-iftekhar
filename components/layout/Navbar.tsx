'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Menu, X, LayoutDashboard } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const supabase = createClient();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      subscription.unsubscribe();
    };
  }, [supabase]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-bg-primary/80 backdrop-blur-md border-b border-border' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <Image 
            src="https://i.ibb.co/VYPsL1JQ/122151.png" 
            alt="The Capital Guru Monogram" 
            width={40} 
            height={40} 
            className="w-10 h-10 object-contain rounded-sm" 
            referrerPolicy="no-referrer" 
          />
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-wider text-text-primary uppercase leading-tight">
              The Capital Guru
            </span>
            <span className="text-[10px] text-gold uppercase tracking-widest font-medium">
              Institutional Grade Edge
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link
                key={link.name}
                href={link.path}
                className={`text-sm font-medium transition-colors hover:text-gold ${
                  isActive ? 'text-gold border-b border-gold pb-1' : 'text-text-muted'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          {!loading && (
            <>
              {user ? (
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-sm font-medium text-gold border border-gold/50 px-5 py-2 rounded-md hover:bg-gold/10 transition-colors"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  Dashboard
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="text-sm font-medium text-gold border border-gold/50 px-5 py-2 rounded-md hover:bg-gold/10 transition-colors"
                >
                  Portal Login
                </Link>
              )}
            </>
          )}
          <Link
            href="/pricing"
            className="text-sm font-medium text-[#000000] bg-gradient-to-r from-gold via-[#E8C96D] to-[#A07828] px-6 py-2 rounded-md hover:opacity-90 transition-opacity font-bold shadow-[0_0_15px_rgba(201,168,76,0.3)]"
          >
            Get Access
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-text-primary p-2"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-bg-primary flex flex-col pt-20 px-6"
        >
          <button
            className="absolute top-6 right-6 text-text-primary p-2"
            onClick={() => setMobileMenuOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
          
          <nav className="flex flex-col gap-6 mt-10">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`text-2xl font-serif ${
                  pathname === link.path ? 'text-gold' : 'text-text-primary'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-4 mt-auto mb-12">
            {!loading && (
              <>
                {user ? (
                  <Link
                    href="/dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 text-center text-gold border border-gold px-6 py-4 rounded-md font-medium"
                  >
                    <LayoutDashboard className="w-5 h-5" />
                    Go to Dashboard
                  </Link>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center text-gold border border-gold px-6 py-4 rounded-md font-medium"
                  >
                    Portal Login
                  </Link>
                )}
              </>
            )}
            <Link
              href="/pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="text-center text-[#000000] bg-gradient-to-r from-gold to-[#A07828] px-6 py-4 rounded-md font-bold"
            >
              Get Access
            </Link>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
