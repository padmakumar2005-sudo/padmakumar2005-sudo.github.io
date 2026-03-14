"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import GlowOrb from "@/components/ui/GlowOrb";
import AnimatedText from "@/components/ui/AnimatedText";
import { person } from "@/data/content";

export default function Hero() {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);
  const [cursor, setCursor] = useState({ x: -200, y: -200 });
  const heroRef = useRef<HTMLElement>(null);

  // Typewriter cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setTaglineIndex((i) => (i + 1) % person.taglines.length);
        setIsTyping(true);
      }, 400);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  // Cursor glow (desktop only)
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handleMouseMove = (e: MouseEvent) => {
      setCursor({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 20% 50%, #1a003a 0%, #0a0010 60%)" }}
    >
      {/* Cursor glow — hidden on touch devices */}
      <div
        className="hidden md:block fixed pointer-events-none z-50 rounded-full mix-blend-screen transition-[left,top] duration-[80ms] ease-out"
        style={{
          width: 24,
          height: 24,
          background: "radial-gradient(circle, rgba(170,0,255,0.6) 0%, transparent 70%)",
          left: cursor.x - 12,
          top: cursor.y - 12,
        }}
      />

      {/* Glow orbs */}
      <GlowOrb size={600} color="violet" className="-top-40 -left-40" animationClass="animate-orb-drift-1" />
      <GlowOrb size={500} color="indigo" className="-bottom-40 -right-32" animationClass="animate-orb-drift-2" />

      {/* Japanese watermark character */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 font-jp font-bold select-none pointer-events-none hidden lg:block"
        style={{ fontSize: "22rem", opacity: 0.028, lineHeight: 1, color: "#aa00ff" }}>
        廿
      </div>

      {/* Rotated decorative text */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 vertical-text text-xs tracking-[0.4em] uppercase font-display text-brand-800/40 select-none pointer-events-none hidden xl:block pr-4">
        Engineering · Consulting · Japan
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full py-28">
        <div className="grid md:grid-cols-[55%_45%] gap-12 md:gap-0 items-center">

          {/* Left: Text */}
          <div>
            {/* Overline */}
            <motion.div
              className="overline-label mb-6 flex items-center gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <span className="w-8 h-px bg-brand-600" />
              Tokyo, Japan · 東京
            </motion.div>

            {/* Name */}
            <h1 className="font-display font-black leading-[1.05] mb-4"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}>
              <AnimatedText
                text={person.firstName}
                className="block text-text-primary"
                delay={0.3}
                stagger={0.06}
              />
              <AnimatedText
                text="A."
                className="block gradient-text"
                delay={0.65}
                stagger={0.1}
              />
            </h1>

            {/* Title */}
            <motion.p
              className="font-display text-xl md:text-2xl text-text-secondary mb-8 font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              {person.title}
            </motion.p>

            {/* Animated tagline */}
            <div className="h-14 mb-10 flex items-center">
              <motion.div
                key={taglineIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: isTyping ? 1 : 0, y: isTyping ? 0 : -10 }}
                transition={{ duration: 0.4 }}
                className="font-body text-lg text-brand-300 border-l-2 border-brand-600 pl-4"
              >
                {person.taglines[taglineIndex]}
              </motion.div>
            </div>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              <a
                href="#portfolio"
                className="px-7 py-3.5 rounded-full font-display font-semibold text-sm transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
                style={{
                  background: "linear-gradient(135deg, #8800e6 0%, #aa00ff 100%)",
                  color: "#f0e6ff",
                  boxShadow: "0 0 30px rgba(170, 0, 255, 0.3)",
                }}
              >
                Explore My Work
              </a>
              <a
                href="#contact"
                className="px-7 py-3.5 rounded-full font-display font-semibold text-sm border border-brand-600/60 text-brand-300 hover:border-brand-400 hover:text-brand-200 transition-all duration-200 hover:bg-brand-900/30"
              >
                Get in Touch
              </a>
            </motion.div>
          </div>

          {/* Right: Abstract geometry */}
          <motion.div
            className="hidden md:flex items-center justify-center relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
          >
            <div className="relative w-72 h-72 lg:w-96 lg:h-96">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border border-brand-700/30 animate-[spin_20s_linear_infinite]" />
              {/* Middle ring */}
              <div className="absolute inset-8 rounded-full border border-brand-600/20 animate-[spin_14s_linear_infinite_reverse]" />
              {/* Inner ring */}
              <div className="absolute inset-16 rounded-full border-2 border-brand-500/30" />
              {/* Floating center orb */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-28 h-28 lg:w-36 lg:h-36 rounded-full animate-float"
                  style={{
                    background: "radial-gradient(circle at 40% 40%, #8800e6 0%, #4a0080 60%, #1a0040 100%)",
                    boxShadow: "0 0 60px rgba(170,0,255,0.4), inset 0 0 30px rgba(170,0,255,0.2)",
                  }}
                />
              </div>
              {/* Orbiting dot 1 */}
              <div className="absolute inset-0 animate-[spin_8s_linear_infinite]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-2.5 h-2.5 rounded-full bg-brand-400 shadow-[0_0_12px_rgba(170,0,255,0.8)]" />
              </div>
              {/* Orbiting dot 2 */}
              <div className="absolute inset-8 animate-[spin_12s_linear_infinite_reverse]">
                <div className="absolute bottom-0 right-0 w-2 h-2 rounded-full bg-brand-300 shadow-[0_0_8px_rgba(221,136,255,0.8)]" />
              </div>
              {/* Stat chips */}
              <div className="absolute -left-8 top-1/4 bg-surface border border-brand-800/60 rounded-xl px-3 py-2 text-center">
                <div className="font-display font-bold text-brand-400 text-lg">22+</div>
                <div className="text-text-muted text-xs">Years</div>
              </div>
              <div className="absolute -right-8 bottom-1/4 bg-surface border border-brand-800/60 rounded-xl px-3 py-2 text-center">
                <div className="font-display font-bold text-brand-400 text-lg">N2</div>
                <div className="text-text-muted text-xs font-jp">日本語</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
      >
        <span className="overline-label">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-brand-600/60 to-transparent animate-float" />
      </motion.div>
    </section>
  );
}
