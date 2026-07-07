import { Activity } from "lucide-react";

type LoginHeaderProps = {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  compact?: boolean;
};

export function LoginHeader({
  eyebrow = "STD GROUP",
  title = "Business Operating System",
  subtitle,
  compact = false
}: LoginHeaderProps) {
  return (
    <header className={`mx-auto w-full max-w-5xl text-center ${compact ? "mb-8" : "mb-12"}`}>
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-leaf/30 bg-leaf/15 text-leaf shadow-lg shadow-emerald-950/20">
        <Activity size={30} />
      </div>
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-leaf">{eyebrow}</p>
      <h1 className={`${compact ? "mt-2 text-3xl" : "mt-3 text-4xl md:text-5xl"} font-bold text-white`}>
        {title}
      </h1>
      {subtitle && <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 md:text-base">{subtitle}</p>}
    </header>
  );
}
