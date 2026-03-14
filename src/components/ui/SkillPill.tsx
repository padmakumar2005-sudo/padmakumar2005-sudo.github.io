import { cn } from "@/lib/utils";

interface SkillPillProps {
  label: string;
  variant?: "filled" | "outlined";
  className?: string;
}

export default function SkillPill({ label, variant = "filled", className }: SkillPillProps) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1.5 rounded-full text-sm font-body transition-all duration-200",
        variant === "filled"
          ? "bg-brand-900/60 text-brand-300 border border-brand-700/40 hover:bg-brand-800/70 hover:border-brand-600/60"
          : "bg-transparent text-brand-400 border border-brand-700/50 hover:border-brand-500/70 hover:text-brand-300",
        className
      )}
    >
      {label}
    </span>
  );
}
