"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import StatCounter from "@/components/ui/StatCounter";
import { person, stats } from "@/data/content";

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0010 0%, #0f0018 50%, #0a0010 100%)" }}>
      {/* Subtle divider line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-700/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Stats */}
        <SectionReveal>
          <div className="grid grid-cols-3 gap-8 md:gap-16 mb-20">
            {stats.map((stat, i) => (
              <StatCounter
                key={i}
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </SectionReveal>

        {/* Bio */}
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 md:gap-16 items-start">
          <SectionReveal direction="left">
            <div>
              <p className="overline-label mb-3">— 01 About</p>
              <h2 className="font-display font-bold text-4xl md:text-5xl text-text-primary leading-tight">
                Who I Am
              </h2>
              {/* Japanese accent */}
              <div className="mt-4 flex items-center gap-3">
                <span className="text-brand-600/60 text-2xl font-jp">{person.locationJp}</span>
                <span className="w-12 h-px bg-brand-700/40" />
                <span className="text-text-muted text-sm font-body">Japan</span>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <p className="font-body text-lg text-text-secondary leading-relaxed">
              {person.bio}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="bg-surface border border-brand-800/30 rounded-xl p-4">
                <div className="text-brand-400 font-display font-semibold mb-1">Location</div>
                <div className="text-text-secondary text-sm font-body">{person.location}</div>
              </div>
              <div className="bg-surface border border-brand-800/30 rounded-xl p-4">
                <div className="text-brand-400 font-display font-semibold mb-1">Languages</div>
                <div className="text-text-secondary text-sm font-body">English · 日本語 (N2)</div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-700/40 to-transparent" />
    </section>
  );
}
