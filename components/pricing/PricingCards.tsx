'use client';
import { motion } from 'motion/react';
import Link from 'next/link';
import { Check } from 'lucide-react';

export default function PricingCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
      {/* Starter Plan */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-bg-card border border-border rounded-xl p-8 h-full flex flex-col"
      >
        <div className="mb-8">
          <span className="text-gold font-medium mb-2 block">Entry Level Intel</span>
          <h3 className="text-3xl font-serif font-bold text-text-primary mb-2">Starter</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-bold text-text-primary">₹2,499</span>
            <span className="text-text-muted">/ Month</span>
          </div>
          <p className="text-sm text-text-dim">₹83 Execution Cost / Day</p>
        </div>

        <ul className="flex flex-col gap-4 mb-8 flex-grow">
          {[
            'Real-time NSE/BSE F&O Signals',
            'Intraday Cash & F&O Alerts',
            'Exact Entry, Stop-Loss & Targets',
            'Positional & Swing Alpha Calls',
            'Private Telegram Channel Access',
            'Pre-Market Analysis Daily'
          ].map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-text-muted">
              <Check className="w-5 h-5 text-green shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/checkout?plan=monthly"
          className="w-full block text-center text-text-primary border border-border hover:border-gold hover:text-gold px-6 py-4 rounded-md transition-all font-bold mt-auto"
        >
          Select Strategy
        </Link>
      </motion.div>

      {/* Pro Plan */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-bg-card border-2 border-gold rounded-xl p-8 relative shadow-[0_0_30px_rgba(201,168,76,0.15)] transform md:-translate-y-4 h-[105%] flex flex-col"
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-gold to-[#A07828] text-[#000000] px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase whitespace-nowrap shadow-md">
          Institutional Choice
        </div>

        <div className="mb-8 mt-2">
          <span className="text-gold font-medium mb-2 block">Our Most Optimized Plan</span>
          <h3 className="text-3xl font-serif font-bold text-text-primary mb-2">Pro</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-5xl font-bold text-text-primary">₹11,999</span>
            <span className="text-text-muted">/ 6 Months</span>
          </div>
          <div className="flex items-center gap-2 mb-2 text-sm">
            <span className="text-red line-through decoration-red/50">₹14,994</span>
            <span className="text-green font-bold">SAVE 25% VS STARTER</span>
          </div>
        </div>

        <ul className="flex flex-col gap-4 mb-8 flex-grow">
          {[
            'Everything in Starter Plan',
            'All Alpha Signal Access',
            'Weekly Market Flow Map',
            'High-Conviction Swing Calls',
            'Priority Support Terminal',
            'Historical Data Index'
          ].map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-text-primary font-medium">
              <Check className="w-5 h-5 text-gold shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/checkout?plan=sixmonth"
          className="w-full block text-center text-[#000000] bg-gradient-to-r from-gold via-[#E8C96D] to-[#A07828] px-6 py-4 rounded-md transition-all font-bold shadow-[0_0_15px_rgba(201,168,76,0.4)] hover:shadow-[0_0_25px_rgba(201,168,76,0.6)] mt-auto"
        >
          ACTIVATE PRO ACCESS →
        </Link>
      </motion.div>

      {/* Elite Plan */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-bg-elevated border border-border rounded-xl p-8 h-full flex flex-col"
      >
        <div className="mb-8">
          <div className="flex justify-between items-start mb-2">
            <span className="text-text-muted font-medium block">The Full Portfolio Engine</span>
            <span className="text-xs bg-gold/20 text-gold px-2 py-1 rounded-full font-bold">Best Value</span>
          </div>
          <h3 className="text-3xl font-serif font-bold text-text-primary mb-2">Elite</h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-4xl font-bold text-text-primary">₹19,999</span>
            <span className="text-text-muted">/ Year</span>
          </div>
          <p className="text-sm text-green font-bold">Only ₹55 / Day</p>
        </div>

        <ul className="flex flex-col gap-4 mb-8 flex-grow">
          {[
            'Everything in Pro Plan',
            '1-on-1 Portfolio Sync Session',
            'Advanced Option Strategies',
            'Early Access Signal Discovery',
            'Full Mentorship Hub Access',
            'Dedicated Account Manager'
          ].map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-text-muted">
              <Check className="w-5 h-5 text-gold shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <Link
          href="/checkout?plan=annual"
          className="w-full block text-center text-text-primary bg-bg-card border border-border hover:border-gold hover:text-gold hover:bg-gold/5 px-6 py-4 rounded-md transition-all font-bold mt-auto"
        >
          Select Elite
        </Link>
      </motion.div>
    </div>
  );
}
