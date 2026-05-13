'use client';

import { motion } from 'motion/react';
import Image from 'next/image';

export default function TestimonialsSection() {
  const testimonials = [
    {
      name: "Rahul S.",
      role: "Full-time Trader",
      highlight: "₹4.2L Profit this Quarter",
      quote: "Recovered capital I lost over 2 years within my first 3 months here. The risk management is ruthless, but the targets are massive.",
    },
    {
      name: "Vikram M.",
      role: "IT Professional",
      highlight: "Consistent 15% Monthly ROI",
      quote: "With my busy schedule, I need precise entries. The pre-market analysis and clear SL/Target alerts on Telegram make trading completely stress-free.",
    },
    {
      name: "Aditya K.",
      role: "Prop Desk Manager",
      highlight: "High Volume Scalper",
      quote: "I use these setups to confirm my own institutional bias. Their BankNifty expiry day accuracy is simply exceptional.",
    }
  ];

  return (
    <section className="py-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-5xl font-serif font-bold text-text-primary text-center mb-16"
        >
          What The 1% Say
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30, x: -20 }}
              whileInView={{ opacity: 1, y: 0, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-bg-card border-l-4 border-gold rounded-r-xl p-8 shadow-lg hover:shadow-xl hover:shadow-gold/5 transition-all"
            >
              <div className="text-gold font-bold text-lg mb-4">&quot;{t.highlight}&quot;</div>
              <p className="font-serif italic text-text-muted text-lg mb-8 leading-relaxed">
                &quot;{t.quote}&quot;
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gold/20 overflow-hidden relative">
                  <Image 
                    src="https://i.ibb.co/7dy8D5w8/TELEGRAM.png"
                    alt="The Capital Guru Member"
                    fill
                    className="object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="text-text-primary font-bold">{t.name}</div>
                  <div className="text-sm text-text-dim">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
