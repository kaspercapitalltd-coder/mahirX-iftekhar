'use client';
import { motion, useInView, animate } from 'motion/react';
import { useRef, useEffect, useState } from 'react';

function AnimatedNumber({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -50px 0px" });

  useEffect(() => {
    const node = ref.current;
    if (!isInView || !node) return;

    if (value === "80%+") {
      const controls = animate(0, 80, {
        duration: 2,
        ease: "easeOut",
        onUpdate(v) { node.textContent = Math.round(v) + "%+"; }
      });
      return () => controls.stop();
    } else if (value === "4800+") {
      const controls = animate(0, 4800, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate(v) { node.textContent = Math.round(v) + "+"; }
      });
      return () => controls.stop();
    } else {
      node.textContent = value;
    }
  }, [value, isInView]);

  // Initial text as fallback while measuring
  return <span ref={ref}>{value === "80%+" || value === "4800+" ? "0" : value}</span>;
}

export default function StatsBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { value: "80%+", label: "Avg Accuracy" },
    { value: "40-0", label: "Monthly Signals" },
    { value: "1:2", label: "Min Risk/Reward" },
    { value: "4800+", label: "Active Elite Members" }
  ];

  return (
    <div ref={ref} className="bg-bg-card border-y border-border py-12 relative z-20 shadow-2xl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-gold/20">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center pt-8 md:pt-0"
            >
              <div className="text-4xl md:text-5xl font-serif font-bold text-gold mb-2 drop-shadow-[0_0_10px_rgba(201,168,76,0.3)]">
                <AnimatedNumber value={stat.value} />
              </div>
              <div className="text-sm text-text-muted uppercase tracking-widest font-medium text-center">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
