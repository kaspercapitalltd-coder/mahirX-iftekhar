'use client';

import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function TradeResultsSection() {
  const fallbackData = [
    {
      instrument: 'BANKNIFTY 48500 CE',
      type: 'Intraday Option',
      entry: 310,
      exit: 480,
      points: '+170',
      badge: 'All Targets Hit'
    },
    {
      instrument: 'NIFTY 22400 PE',
      type: 'Intraday Option',
      entry: 45,
      exit: 135,
      points: '+90',
      badge: 'Triple Return'
    },
    {
      instrument: 'FINNIFTY 21200 CE',
      type: 'Scalp',
      entry: 120,
      exit: 165,
      points: '+45',
      badge: 'Target 1 Hit'
    }
  ];

  return (
    <section className="py-24 bg-bg-primary">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-text-primary mb-4">
            Recent Market Dominance
          </h2>
          <p className="text-text-muted text-lg">We let our results do the talking.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fallbackData.map((trade, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-bg-card border-t-2 border-gold rounded-xl p-6 shadow-xl hover:shadow-[0_0_30px_rgba(201,168,76,0.15)] transition-shadow group"
            >
              <div className="flex justify-between items-start mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-gold bg-gold/10 px-3 py-1 rounded-full">
                  {trade.type}
                </span>
                <span className="bg-green/10 text-green text-xs font-bold px-2 py-1 rounded-sm border border-green/20">
                  {trade.badge}
                </span>
              </div>
              
              <h3 className="text-xl font-bold mb-6 text-text-primary group-hover:text-gold transition-colors">{trade.instrument}</h3>
              
              <div className="flex justify-between items-end border-t border-border pt-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-text-dim uppercase tracking-wider">Entry & Exit</span>
                  <span className="text-sm text-text-muted">₹{trade.entry} → ₹{trade.exit}</span>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-text-dim uppercase tracking-wider">Profit</span>
                  <div className="flex items-center gap-1 text-green font-bold text-lg">
                    <ArrowUpRight className="w-5 h-5" />
                    {trade.points} Pts
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
