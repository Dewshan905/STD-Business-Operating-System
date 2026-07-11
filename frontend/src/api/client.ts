import axios from "axios";
import toast from "react-hot-toast";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5088/api",
  timeout: 15000
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("std_access_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    if (error.response?.status === 401 && !original?._retry) {
      original._retry = true;
      const refreshToken = localStorage.getItem("std_refresh_token");
      if (refreshToken) {
        try {
          const response = await axios.post<AuthTokens>(`${api.defaults.baseURL}/auth/refresh`, { refreshToken });
          localStorage.setItem("std_access_token", response.data.accessToken);
          localStorage.setItem("std_refresh_token", response.data.refreshToken);
          original.headers.Authorization = `Bearer ${response.data.accessToken}`;
          return api(original);
        } catch {
          localStorage.removeItem("std_access_token");
          localStorage.removeItem("std_refresh_token");
          localStorage.removeItem("std_user");
        }
      }
    }
    return Promise.reject(error);
  }
);

export type AuthUser = {
  id: string;
  email: string;
  fullName: string;
  role: string;
  branchId?: string | null;
};

export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type LoginResponse = AuthTokens & {
  user: AuthUser;
};

export type LoginRequest = {
  branch: string;
  role: string;
  email: string;
  password: string;
};

export type OwnerDashboard = {
  todaySales: number;
  monthSales: number;
  openBranches: number;
  lowStockItems: number;
  pendingApprovals: number;
  unreadAlerts: number;
  rentalDue: number;
  agricultureProfit: number;

  branchEarnings?: {
    id: string;
    name: string;
    todaySales: number;
    monthSales: number;
  }[];

  scope?: "all" | "branch" | "own" | "none";
};

export type ErpRecord = Record<string, unknown> & { id: string };

export async function login(credentials: LoginRequest) {
  const { email, password, branch, role } = credentials;
  const response = await api.post<LoginResponse>("/auth/login", { email, password });
  localStorage.setItem("std_login_context", JSON.stringify({ branch, role }));
  localStorage.setItem("std_access_token", response.data.accessToken);
  localStorage.setItem("std_refresh_token", response.data.refreshToken);
  localStorage.setItem("std_user", JSON.stringify(response.data.user));
  return response.data;
}

export function getStoredUser(): AuthUser | null {
  const raw = localStorage.getItem("std_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function logout() {
  localStorage.removeItem("std_access_token");
  localStorage.removeItem("std_refresh_token");
  localStorage.removeItem("std_user");
  localStorage.removeItem("std_login_context");
  toast.success("Signed out");
}

export async function getOwnerDashboard() {
  const response = await api.get<OwnerDashboard>("/dashboards/owner");
  return response.data;
}

export async function listErpModule<T = ErpRecord>(module: string, params?: { take?: number; skip?: number; search?: string }) {
  const response = await api.get<T[]>(`/erp/${module}`, { params });
  return response.data;
}

export async function getErpRecord<T = ErpRecord>(module: string, id: string) {
  const response = await api.get<T>(`/erp/${module}/${id}`);
  return response.data;
}

export async function createErpRecord<T = ErpRecord>(module: string, data: Record<string, unknown>) {
  const response = await api.post<T>(`/erp/${module}`, data);
  return response.data;
}

export async function updateErpRecord<T = ErpRecord>(module: string, id: string, data: Record<string, unknown>) {
  const response = await api.patch<T>(`/erp/${module}/${id}`, data);
  return response.data;
}

export async function deleteErpRecord(module: string, id: string) {
  const response = await api.delete<{ id: string; deleted: boolean }>(`/erp/${module}/${id}`);
  return response.data;
}

export async function exportErpModule(module: string, format: "csv" | "xlsx" | "pdf" | "print") {
  const response = await api.get<{ rows: ErpRecord[] }>(`/erp/${module}/export/${format}`);
  return response.data.rows;
}
