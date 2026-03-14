"use client";

import { useScrollY } from "@/hooks/useScrollProgress";
import { cn } from "@/lib/utils";
import { person } from "@/data/content";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Skills", href: "#skills" },
];

export default function Navbar() {
  const scrollY = useScrollY();
  const scrolled = scrollY > 80;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-brand-900/50 shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Monogram */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full border-2 border-brand-600/60 flex items-center justify-center group-hover:border-brand-400 transition-colors duration-200"
            style={{ background: "radial-gradient(circle, #2d0060 0%, #1a0040 100%)" }}>
            <span className="font-display font-bold text-sm text-brand-300 group-hover:text-brand-200">PA</span>
          </div>
          <span className={cn(
            "font-display font-semibold text-sm text-text-secondary transition-opacity duration-200",
            scrolled ? "opacity-100" : "opacity-0"
          )}>
            {person.firstName} A.
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-body text-sm text-text-secondary hover:text-text-primary transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-brand-500 group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* Contact CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-display font-medium border border-brand-700/50 text-brand-300 hover:border-brand-500 hover:text-brand-200 hover:bg-brand-900/30 transition-all duration-200"
        >
          Contact
        </a>

        {/* Mobile menu indicator */}
        <div className="md:hidden flex gap-1.5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="w-1.5 h-1.5 rounded-full bg-brand-700 hover:bg-brand-500 transition-colors duration-200"
              aria-label={link.label}
            />
          ))}
        </div>
      </nav>
    </header>
  );
}
