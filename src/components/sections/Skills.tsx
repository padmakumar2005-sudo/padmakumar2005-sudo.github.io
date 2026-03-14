"use client";

import SectionReveal from "@/components/ui/SectionReveal";
import SkillPill from "@/components/ui/SkillPill";
import { skills } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32 overflow-hidden">
      {/* Diagonal stripe texture */}
      <div className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          backgroundImage: "repeating-linear-gradient(-45deg, rgba(170,0,255,0.02) 0px, rgba(170,0,255,0.02) 1px, transparent 1px, transparent 40px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section heading */}
        <SectionReveal className="mb-16">
          <p className="overline-label mb-3">— 04 Skills</p>
          <h2 className="font-display font-bold leading-tight text-text-primary"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Toolkit &amp; Craft
          </h2>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {/* Cluster 1: Strategic */}
          <SectionReveal delay={0}>
            <div>
              <h3 className="font-display font-semibold text-brand-400 text-sm uppercase tracking-widest mb-5 pb-3 border-b border-brand-800/40">
                Strategic Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.strategic.map((s) => (
                  <SkillPill key={s} label={s} variant="filled" />
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Cluster 2: Domain Knowledge */}
          <SectionReveal delay={0.1}>
            <div>
              <h3 className="font-display font-semibold text-brand-400 text-sm uppercase tracking-widest mb-5 pb-3 border-b border-brand-800/40">
                Domain Knowledge
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.domains.map((s) => (
                  <SkillPill key={s} label={s} variant="outlined" />
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Cluster 3: Credentials */}
          <SectionReveal delay={0.2}>
            <div>
              <h3 className="font-display font-semibold text-brand-400 text-sm uppercase tracking-widest mb-5 pb-3 border-b border-brand-800/40">
                Credentials
              </h3>
              <div className="space-y-3">
                {skills.credentials.map((cred) => (
                  <div
                    key={cred.label}
                    className="relative overflow-hidden rounded-xl p-4 border transition-all duration-200 hover:border-brand-600/40"
                    style={{
                      background: cred.accent === "gold"
                        ? "rgba(201, 162, 39, 0.05)"
                        : "rgba(170, 0, 255, 0.05)",
                      borderColor: cred.accent === "gold"
                        ? "rgba(201, 162, 39, 0.25)"
                        : "rgba(74, 0, 128, 0.4)",
                    }}
                  >
                    {/* Background watermark label */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 font-display font-black text-4xl select-none pointer-events-none"
                      style={{
                        opacity: 0.06,
                        color: cred.accent === "gold" ? "#c9a227" : "#aa00ff",
                      }}>
                      {cred.label}
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className="font-display font-bold text-base"
                          style={{ color: cred.accent === "gold" ? "#c9a227" : "#cc44ff" }}
                        >
                          {cred.label}
                        </span>
                        {cred.accent === "gold" && (
                          <span className="font-jp text-xs text-yellow-600/60">{(cred as { detail?: string }).detail}</span>
                        )}
                      </div>
                      <p className="text-text-secondary text-sm font-body">{cred.description}</p>
                      {cred.accent !== "gold" && (
                        <p className="text-text-muted text-xs font-body mt-0.5">{(cred as { detail?: string }).detail}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
}
