"use client";

import { motion } from "framer-motion";

interface TimelineCardProps {
  company: string;
  initials: string;
  role: string;
  period: string;
  current: boolean;
  bullets: string[];
  index: number;
}

export default function TimelineCard({
  company,
  initials,
  role,
  period,
  current,
  bullets,
  index,
}: TimelineCardProps) {
  return (
    <motion.div
      className="relative pl-12 md:pl-16"
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
    >
      {/* Timeline node */}
      <div className="absolute left-0 top-2 flex items-center justify-center">
        {current && (
          <>
            <span className="absolute w-7 h-7 rounded-full border border-brand-500/40 animate-pulse-ring" />
            <span className="absolute w-7 h-7 rounded-full border border-brand-500/20 animate-pulse-ring [animation-delay:0.8s]" />
          </>
        )}
        <div className="relative z-10 w-9 h-9 rounded-full bg-brand-900 border-2 border-brand-500/60 flex items-center justify-center">
          <span className="text-brand-400 text-xs font-display font-bold">{initials}</span>
        </div>
      </div>

      {/* Card */}
      <div className="bg-surface border border-brand-800/40 rounded-2xl p-6 md:p-8 hover:border-brand-600/40 transition-all duration-300 hover:shadow-lg hover:shadow-brand-900/20">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-lg font-bold text-text-primary">{company}</h3>
            <p className="text-brand-400 font-body text-sm">{role}</p>
          </div>
          <span className="text-text-muted text-sm font-body whitespace-nowrap">
            {period}
            {current && (
              <span className="ml-2 inline-block w-2 h-2 rounded-full bg-brand-500 animate-pulse" />
            )}
          </span>
        </div>
        <ul className="space-y-2">
          {bullets.map((bullet, i) => (
            <li key={i} className="flex gap-3 text-text-secondary text-sm font-body leading-relaxed">
              <span className="text-brand-600 mt-0.5 shrink-0">▸</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}
