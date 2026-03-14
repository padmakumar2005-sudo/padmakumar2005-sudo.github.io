"use client";

import { motion } from "framer-motion";
import SectionReveal from "@/components/ui/SectionReveal";
import PortfolioCard from "@/components/ui/PortfolioCard";
import { portfolio } from "@/data/content";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] as [number, number, number, number] } },
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 md:py-32 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a0010 0%, #0c0015 50%, #0a0010 100%)" }}>
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-700/40 to-transparent" />

      {/* Rotated decorative text — bleeds past container intentionally */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 vertical-text text-xs tracking-[0.4em] uppercase font-display text-brand-900/50 select-none pointer-events-none hidden xl:block pr-4">
        Impact & Results
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section heading */}
        <SectionReveal className="mb-16">
          <p className="overline-label mb-3">— 03 Portfolio</p>
          <h2 className="font-display font-bold leading-tight text-text-primary"
            style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>
            Impact Stories
          </h2>
          <p className="mt-4 font-body text-text-secondary max-w-xl">
            Not just what was done — but why it was hard, and why it mattered.
          </p>
        </SectionReveal>

        {/* Asymmetric card grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {/* First card bleeds slightly — intentional broken grid */}
          {portfolio.map((item, i) => (
            <motion.div
              key={item.id}
              variants={cardVariants}
              className={i === 0 ? "md:-mt-4" : i === 2 ? "md:mt-4" : ""}
            >
              <PortfolioCard
                metric={item.metric}
                headline={item.headline}
                period={item.period}
                industry={item.industry}
                story={item.story}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-700/40 to-transparent" />
    </section>
  );
}
