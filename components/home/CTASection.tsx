'use client';

import Link from 'next/link';
import { motion } from 'motion/react';

export default function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden bg-bg-card border-t border-border">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,168,76,0.15),_transparent_60%)] -z-10" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-serif font-bold text-text-primary mb-6"
        >
          Stop Gambling. <br />
          <span className="text-gold">Start Trading.</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-xl text-text-muted mb-10 leading-relaxed max-w-2xl mx-auto"
        >
          Join elite traders who rely on our systematic approach to navigate the highly volatile Indian options market with precision.
        </motion.p>
        
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link href="/pricing" className="inline-block relative">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block text-[#000000] bg-gradient-to-r from-gold via-[#E8C96D] to-[#A07828] px-10 py-5 rounded-md font-bold text-xl shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:shadow-[0_0_40px_rgba(201,168,76,0.5)] transition-all"
            >
              Secure Your Access Now
            </motion.div>
          </Link>
        </motion.div>
        
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-8 text-xs text-text-dim max-w-lg mx-auto"
        >
          The Capital Guru is not SEBI-registered. All signals are for educational and informational purposes only. Trading in F&O involves substantial risk.
        </motion.p>
      </div>
    </section>
  );
}
