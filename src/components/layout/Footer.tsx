import { person } from "@/data/content";

export default function Footer() {
  return (
    <footer id="contact" className="relative py-20 md:py-24 border-t border-brand-900/50"
      style={{ background: "linear-gradient(180deg, #0a0010 0%, #06000a 100%)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-16">
          {/* Left: Identity */}
          <div>
            <div className="font-display font-black text-2xl text-text-primary mb-1">{person.name}</div>
            <div className="text-brand-400 font-body text-sm mb-4">{person.title}</div>
            <div className="flex items-center gap-2 text-text-muted text-sm font-body">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-600 animate-pulse" />
              {person.location}
            </div>
          </div>

          {/* Center: Navigation */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-text-muted mb-5">Navigate</h4>
            <ul className="space-y-3">
              {["About", "Experience", "Portfolio", "Skills"].map((label) => (
                <li key={label}>
                  <a
                    href={`#${label.toLowerCase()}`}
                    className="font-body text-sm text-text-secondary hover:text-brand-300 transition-colors duration-200"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact */}
          <div>
            <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-text-muted mb-5">Get in Touch</h4>
            <div className="space-y-3">
              <a
                href={`mailto:${person.email}`}
                className="flex items-center gap-3 font-body text-sm text-text-secondary hover:text-brand-300 transition-colors duration-200 group"
              >
                <span className="w-8 h-8 rounded-lg bg-brand-900/50 border border-brand-800/40 flex items-center justify-center group-hover:border-brand-600/40 transition-colors">
                  ✉
                </span>
                {person.email}
              </a>
              <a
                href={`tel:${person.phone}`}
                className="flex items-center gap-3 font-body text-sm text-text-secondary hover:text-brand-300 transition-colors duration-200 group"
              >
                <span className="w-8 h-8 rounded-lg bg-brand-900/50 border border-brand-800/40 flex items-center justify-center group-hover:border-brand-600/40 transition-colors">
                  ✆
                </span>
                {person.phone}
              </a>
              <div className="flex items-center gap-3 font-body text-sm text-text-muted">
                <span className="w-8 h-8 rounded-lg bg-brand-900/50 border border-brand-800/40 flex items-center justify-center">
                  ◎
                </span>
                <span>{person.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-brand-900/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-text-muted text-xs font-body">
            © {new Date().getFullYear()} {person.name}. All rights reserved.
          </p>
          <p className="text-text-muted text-xs font-body font-jp opacity-50">
            東京 · 日本
          </p>
        </div>
      </div>
    </footer>
  );
}
