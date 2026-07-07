import { Navigate, Route, Routes, useParams } from "react-router-dom";
import type { AuthUser } from "../../api/client";
import { findWorkplace } from "./loginData";
import { LoginForm } from "./LoginForm";
import { RoleSelection } from "./RoleSelection";
import { WorkplaceSelection } from "./WorkplaceSelection";

type LoginHomeProps = {
  onLogin: (user: AuthUser) => void;
};

function WorkplaceRoute({ onLogin }: LoginHomeProps) {
  const { workplaceId } = useParams();
  const workplace = findWorkplace(workplaceId);

  if (!workplace) return <Navigate to="/login" replace />;
  if (workplace.type === "OWNER") return <LoginForm onLogin={onLogin} />;
  return <RoleSelection />;
}

export function LoginHome({ onLogin }: LoginHomeProps) {
  return (
    <main className="min-h-screen overflow-hidden bg-slate-950 px-4 py-10 text-slate-100 sm:px-6 lg:px-8">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(31,122,90,0.22),transparent_34%),linear-gradient(135deg,rgba(15,23,42,0.55),transparent_45%)]" />
      <div className="relative z-10 flex min-h-[calc(100vh-5rem)] items-center">
        <div className="w-full">
          <Routes>
            <Route path="/login" element={<WorkplaceSelection />} />
            <Route path="/login/:workplaceId" element={<WorkplaceRoute onLogin={onLogin} />} />
            <Route path="/login/:workplaceId/:roleId" element={<LoginForm onLogin={onLogin} />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </div>
    </main>
  );
}
