'use client';

import { Target, Shield, Zap, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

export default function FeaturesSection() {
  const features = [
    {
      icon: <Target className="w-8 h-8" />,
      title: 'High-Probability Setups',
      desc: 'Proprietary algorithms filter noise, deliver only most lucrative F&O opportunities. No overtrading.'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Strict Risk Management',
      desc: 'Every signal: predefined stop-loss + multiple target levels. Capital preservation is highest institutional priority.'
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: 'Real-Time Delivery',
      desc: 'Instant execution alerts to Telegram. Millisecond precision so you never miss critical market move.'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'Verified Track Record',
      desc: 'Every call documented, every result published. No cherry-picking. Full transparency on wins and losses.'
    }
  ];

  return (
    <section className="py-24 bg-bg-elevated relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-text-primary leading-tight">
            Systematic. Ruthless. <span className="text-gold">Profitable.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg-card p-8 rounded-xl border border-border hover:border-gold/50 transition-all duration-300 hover:-translate-y-1 group"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center text-gold mb-6 group-hover:scale-110 transition-transform">
                {item.icon}
              </div>
              <h3 className="text-2xl font-serif text-text-primary mb-4 font-bold">{item.title}</h3>
              <p className="text-text-muted leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
