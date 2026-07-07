import { ArrowLeft, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { login, type AuthUser } from "../../api/client";
import { LoginHeader } from "../../components/login/LoginHeader";
import { findRole, findWorkplace, ownerRole } from "./loginData";
import type { LoginCredentials } from "./types";

type LoginFormProps = {
  onLogin: (user: AuthUser) => void;
};

type FormValues = {
  email: string;
  password: string;
};

export function LoginForm({ onLogin }: LoginFormProps) {
  const { workplaceId, roleId } = useParams();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const workplace = findWorkplace(workplaceId);
  const role = workplace?.type === "OWNER" ? ownerRole : findRole(roleId);
  const form = useForm<FormValues>({ defaultValues: { email: "", password: "" } });

  const mutation = useMutation({
    mutationFn: (values: LoginCredentials) => login(values),
    onSuccess: (data) => {
      toast.success(`Welcome, ${data.user.fullName}`);
      onLogin(data.user);
      navigate("/", { replace: true });
    },
    onError: () => toast.error("Login failed")
  });

  if (!workplace) return <Navigate to="/login" replace />;
  if (workplace.type === "SHOP" && !role) return <Navigate to={`/login/${workplace.id}`} replace />;

  const backPath = workplace.type === "OWNER" ? "/login" : `/login/${workplace.id}`;

  return (
    <section>
      <LoginHeader title="STD GROUP" subtitle="Secure access to the Business Operating System" compact />
      <form
        onSubmit={form.handleSubmit((values) =>
          mutation.mutate({
            branch: workplace.id,
            role: role?.value ?? ownerRole.value,
            email: values.email,
            password: values.password
          })
        )}
        className="mx-auto w-full max-w-md rounded-lg border border-slate-800 bg-slate-900/85 p-6 text-white shadow-2xl shadow-black/30"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-leaf text-white">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase text-leaf">STD GROUP</p>
            <h2 className="text-xl font-bold">Sign In</h2>
          </div>
        </div>

        <div className="mt-6 grid gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Workplace</span>
            <span className="font-semibold text-white">{workplace.name}</span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="text-slate-400">Role</span>
            <span className="font-semibold text-white">{role?.name ?? ownerRole.name}</span>
          </div>
        </div>

        <label className="mt-6 block text-sm font-medium text-slate-200">
          Email
          <input
            type="email"
            autoComplete="email"
            className="mt-2 h-11 w-full rounded border border-slate-700 bg-slate-950 px-3 text-white outline-none transition placeholder:text-slate-600 focus:border-leaf focus:ring-2 focus:ring-leaf/20"
            {...form.register("email", { required: true })}
          />
        </label>

        <label className="mt-4 block text-sm font-medium text-slate-200">
          Password
          <div className="relative mt-2">
            <input
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              className="h-11 w-full rounded border border-slate-700 bg-slate-950 px-3 pr-12 text-white outline-none transition placeholder:text-slate-600 focus:border-leaf focus:ring-2 focus:ring-leaf/20"
              {...form.register("password", { required: true })}
            />
            <button
              type="button"
              onClick={() => setShowPassword((current) => !current)}
              className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded text-slate-400 transition hover:bg-slate-800 hover:text-white"
              title={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>
        </label>

        <button
          disabled={mutation.isPending}
          className="mt-6 flex h-11 w-full items-center justify-center rounded bg-leaf font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {mutation.isPending ? "Signing in..." : "Sign In"}
        </button>

        <button
          type="button"
          onClick={() => navigate(backPath)}
          className="mt-3 flex h-10 w-full items-center justify-center gap-2 rounded border border-slate-700 text-sm font-medium text-slate-300 transition hover:border-leaf/70 hover:text-white"
        >
          <ArrowLeft size={16} />
          Back
        </button>
      </form>
    </section>
  );
}
