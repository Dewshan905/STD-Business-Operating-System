import type { LucideIcon } from "lucide-react";

export type WorkplaceType = "OWNER" | "SHOP";

export interface Workplace {
  id: string;
  name: string;
  subtitle?: string;
  type?: WorkplaceType;
  icon?: LucideIcon;
  disabled?: boolean;
}

export interface LoginRole {
  id: string;
  name: string;
  subtitle?: string;
  value: string;
  icon?: LucideIcon;
}

export type LoginCredentials = {
  branch: string;
  role: string;
  email: string;
  password: string;
};
