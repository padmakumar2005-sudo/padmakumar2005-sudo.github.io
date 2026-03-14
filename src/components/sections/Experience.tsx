"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import TimelineCard from "@/components/ui/TimelineCard";
import { experiences } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "repeating-linear-gradient(135deg, rgba(170,0,255,0.015) 0px, rgba(170,0,255,0.015) 1px, transparent 1px, transparent 60px)",
        }}
      />

      {/* Rotated decorative text */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 vertical-text text-xs tracking-[0.4em] uppercase font-display text-brand-900/50 select-none pointer-events-none hidden xl:block pl-4">
        Career Journey
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12">
        {/* Section heading */}
        <SectionReveal className="mb-16">
          <p className="overline-label mb-3">— 02 Experience</p>
          <h2 className="font-display font-bold leading-tight text-text-primary"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Where I&apos;ve Been
          </h2>
          <p className="mt-4 font-body text-text-secondary max-w-xl">
            22 years. Three companies. One mission — building trust at the intersection of global engineering and Japanese industry.
          </p>
        </SectionReveal>

        {/* Timeline */}
        <div className="relative">
          {/* Spine */}
          <div className="absolute left-[1.1rem] md:left-[1.1rem] top-3 bottom-3 w-px border-l-2 border-dashed border-brand-700/30" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <TimelineCard
                key={exp.id}
                company={exp.company}
                initials={exp.initials}
                role={exp.role}
                period={exp.period}
                current={exp.current}
                bullets={exp.bullets}
                index={i}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
