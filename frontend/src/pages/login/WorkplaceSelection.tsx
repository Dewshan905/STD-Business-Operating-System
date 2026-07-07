import { useNavigate } from "react-router-dom";
import { WorkplaceCard } from "../../components/login/WorkplaceCard";
import { LoginHeader } from "../../components/login/LoginHeader";
import { workplaces } from "./loginData";
import type { Workplace } from "./types";

export function WorkplaceSelection() {
  const navigate = useNavigate();

  const selectWorkplace = (workplace: Workplace) => {
    if (!workplace.disabled) navigate(`/login/${workplace.id}`);
  };

  return (
    <section>
      <LoginHeader title="Business Operating System" />
      <div className="mx-auto grid w-full max-w-5xl gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {workplaces.map((workplace) => (
          <WorkplaceCard key={workplace.id} workplace={workplace} onSelect={selectWorkplace} />
        ))}
      </div>
    </section>
  );
}
