import { ArrowRight, LockKeyhole } from "lucide-react";
import type { Workplace } from "../../pages/login/types";

type WorkplaceCardProps = {
  workplace: Workplace;
  onSelect: (workplace: Workplace) => void;
};

export function WorkplaceCard({ workplace, onSelect }: WorkplaceCardProps) {
  const Icon = workplace.icon;
  const disabled = Boolean(workplace.disabled);

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onSelect(workplace)}
      className={`group min-h-44 rounded-lg border p-5 text-left transition duration-200 ${
        disabled
          ? "cursor-not-allowed border-slate-800/80 bg-slate-900/45 text-slate-500"
          : "border-slate-800 bg-slate-900/80 text-white shadow-sm shadow-black/20 hover:-translate-y-1 hover:border-leaf/70 hover:bg-slate-900 hover:shadow-xl hover:shadow-emerald-950/20"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <span className={`flex h-12 w-12 items-center justify-center rounded-lg ${disabled ? "bg-slate-800 text-slate-500" : "bg-leaf/15 text-leaf"}`}>
          {Icon && <Icon size={24} />}
        </span>
        <span className={`flex h-9 w-9 items-center justify-center rounded-full transition ${disabled ? "bg-slate-800 text-slate-500" : "bg-slate-800 text-slate-300 group-hover:bg-leaf group-hover:text-white"}`}>
          {disabled ? <LockKeyhole size={16} /> : <ArrowRight size={16} />}
        </span>
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold">{workplace.name}</h2>
        {workplace.subtitle && <p className="mt-1 text-sm text-slate-400">{workplace.subtitle}</p>}
      </div>
    </button>
  );
}
