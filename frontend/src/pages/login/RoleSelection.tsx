import { ArrowLeft } from "lucide-react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { LoginHeader } from "../../components/login/LoginHeader";
import { RoleCard } from "../../components/login/RoleCard";
import { findWorkplace, shopRoles } from "./loginData";
import type { LoginRole } from "./types";

export function RoleSelection() {
  const { workplaceId } = useParams();
  const navigate = useNavigate();
  const workplace = findWorkplace(workplaceId);

  if (!workplace || workplace.type !== "SHOP") return <Navigate to="/login" replace />;

  const selectRole = (role: LoginRole) => navigate(`/login/${workplace.id}/${role.id}`);

  return (
    <section>
      <LoginHeader title={workplace.name} subtitle="Choose Account" compact />
      <div className="mx-auto w-full max-w-3xl">
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="mb-5 inline-flex h-10 items-center gap-2 rounded border border-slate-800 bg-slate-900/60 px-3 text-sm font-medium text-slate-300 transition hover:border-leaf/70 hover:text-white"
        >
          <ArrowLeft size={16} />
          Back
        </button>
        <div className="grid gap-4 sm:grid-cols-2">
          {shopRoles.map((role) => (
            <RoleCard key={role.id} role={role} onSelect={selectRole} />
          ))}
        </div>
      </div>
    </section>
  );
}
