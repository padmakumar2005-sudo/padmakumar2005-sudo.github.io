"use client";

import { motion } from "framer-motion";

interface PortfolioCardProps {
  metric: string;
  headline: string;
  period: string;
  industry: string;
  story: string;
}

export default function PortfolioCard({
  metric,
  headline,
  period,
  industry,
  story,
}: PortfolioCardProps) {
  return (
    <motion.div
      className="group relative bg-surface border border-brand-800/40 rounded-2xl p-7 overflow-hidden cursor-default"
      whileHover={{ y: -8, transition: { duration: 0.25, ease: "easeOut" } }}
      style={{
        boxShadow: "inset 0 0 0 0 rgba(170, 0, 255, 0)",
      }}
    >
      {/* Hover inner glow */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: "inset 0 0 40px rgba(170, 0, 255, 0.08)" }} />

      {/* Watermark metric */}
      <div className="absolute -right-4 -bottom-6 font-display font-black text-8xl md:text-9xl text-brand-500/[0.05] pointer-events-none select-none group-hover:text-brand-500/[0.09] group-hover:scale-110 transition-all duration-500 origin-bottom-right leading-none">
        {metric}
      </div>

      {/* Industry tag */}
      <span className="inline-block mb-4 px-2.5 py-0.5 rounded-full text-xs font-body border border-brand-700/50 text-brand-400 uppercase tracking-wider">
        {industry}
      </span>

      {/* Content */}
      <h3 className="font-display text-xl font-bold text-text-primary mb-1 leading-snug group-hover:text-brand-300 transition-colors duration-200">
        {headline}
      </h3>
      <p className="text-text-muted text-xs font-body mb-4">{period}</p>
      <p className="text-text-secondary text-sm font-body leading-relaxed relative z-10">
        {story}
      </p>
    </motion.div>
  );
}
