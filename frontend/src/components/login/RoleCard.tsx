import { ArrowRight } from "lucide-react";
import type { LoginRole } from "../../pages/login/types";

type RoleCardProps = {
  role: LoginRole;
  onSelect: (role: LoginRole) => void;
};

export function RoleCard({ role, onSelect }: RoleCardProps) {
  const Icon = role.icon;

  return (
    <button
      type="button"
      onClick={() => onSelect(role)}
      className="group min-h-40 rounded-lg border border-slate-800 bg-slate-900/80 p-5 text-left text-white shadow-sm shadow-black/20 transition duration-200 hover:-translate-y-1 hover:border-leaf/70 hover:bg-slate-900 hover:shadow-xl hover:shadow-emerald-950/20"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-leaf/15 text-leaf">
          {Icon && <Icon size={24} />}
        </span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-800 text-slate-300 transition group-hover:bg-leaf group-hover:text-white">
          <ArrowRight size={16} />
        </span>
      </div>
      <div className="mt-8">
        <h2 className="text-xl font-bold">{role.name}</h2>
        {role.subtitle && <p className="mt-1 text-sm text-slate-400">{role.subtitle}</p>}
      </div>
    </button>
  );
}
