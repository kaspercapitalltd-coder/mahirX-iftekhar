'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import TelegramPhoneMockup from './TelegramPhoneMockup';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden pt-20 pb-32">
      {/* Background with radial gradient and subtle grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-bg-elevated via-bg-primary to-[#050505] -z-20" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(201,168,76,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(201,168,76,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full flex flex-col lg:flex-row items-center gap-12 relative z-10">
        <div className="flex-1 text-center lg:text-left flex flex-col items-center lg:items-start max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/5 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green"></span>
            </span>
            <span className="text-gold text-xs font-bold tracking-widest uppercase">Institutional Grade Trading</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-text-primary mb-6 leading-tight"
          >
            The Edge For <br />
            <span className="bg-gradient-to-r from-gold via-[#E8C96D] to-[#A07828] bg-clip-text text-transparent pb-2 block">
              The Top 1%
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-text-muted mb-10 max-w-2xl leading-relaxed"
          >
            Providing the mathematically-superior advantage to a limited cohort of 4,800+ elite institutional-grade members since 2021.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-12"
          >
            <div className="px-4 py-2 rounded-md bg-bg-card border border-border text-sm text-text-muted">
              Exchange Reach: <span className="text-text-primary font-medium">NSE • BSE • F&O</span>
            </div>
            <div className="px-4 py-2 rounded-md bg-bg-card border border-border text-sm text-text-muted">
              Performance Index: <span className="text-green font-medium">80%+ Verified Alpha</span>
            </div>
            <div className="px-4 py-2 rounded-md bg-bg-card border border-border text-sm text-text-muted">
              Execution Channel: <span className="text-text-primary font-medium">Real-Time Telegram</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Link href="/pricing" className="w-full sm:w-auto relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto text-center text-[#000000] bg-gradient-to-r from-gold via-[#E8C96D] to-[#A07828] px-8 py-4 rounded-md font-bold text-lg shadow-[0_0_20px_rgba(201,168,76,0.25)] hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all"
              >
                View Subscription Plans
              </motion.div>
            </Link>
            <Link href="/about" className="w-full sm:w-auto relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full sm:w-auto text-center text-gold border border-gold/50 px-8 py-4 rounded-md font-medium text-lg hover:bg-gold/10 transition-colors"
              >
                Discover Our Edge
              </motion.div>
            </Link>
          </motion.div>
        </div>

        {/* Right side graphical element (hidden on small screens) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="hidden lg:block flex-1 relative perspective-1000"
        >
          <div className="absolute inset-0 bg-gold/30 blur-[120px] rounded-full scale-75" />
          <TelegramPhoneMockup />
        </motion.div>
      </div>
    </section>
  );
}
