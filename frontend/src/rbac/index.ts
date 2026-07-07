import { createElement, Fragment, type ReactNode } from "react";
import { Navigate } from "react-router-dom";

export const ACTIVE_ROLES = ["OWNER", "BRANCH_MANAGER", "CASHIER"] as const;

export type Role = (typeof ACTIVE_ROLES)[number];

export type Permission =
  | "dashboard.view"
  | "pos.use"
  | "inventory.read"
  | "inventory.create"
  | "inventory.update"
  | "inventory.delete"
  | "inventory.export"
  | "purchasing.read"
  | "purchasing.create"
  | "purchasing.update"
  | "purchasing.delete"
  | "purchasing.export"
  | "employees.read"
  | "employees.create"
  | "employees.update"
  | "employees.delete"
  | "employees.export"
  | "finance.read"
  | "finance.create"
  | "finance.update"
  | "finance.delete"
  | "finance.export"
  | "rental.read"
  | "rental.create"
  | "rental.update"
  | "rental.delete"
  | "rental.export"
  | "agriculture.read"
  | "agriculture.create"
  | "agriculture.update"
  | "agriculture.delete"
  | "agriculture.export"
  | "reports.full"
  | "reports.limited"
  | "reports.ownShift"
  | "reports.export"
  | "admin.read"
  | "admin.create"
  | "admin.update"
  | "admin.delete"
  | "admin.export"
  | "settings.read"
  | "settings.update";

export type ReportScope = "full" | "limited" | "ownShift" | "none";

export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  OWNER: [
    "dashboard.view",
    "pos.use",
    "inventory.read",
    "inventory.create",
    "inventory.update",
    "inventory.delete",
    "inventory.export",
    "purchasing.read",
    "purchasing.create",
    "purchasing.update",
    "purchasing.delete",
    "purchasing.export",
    "employees.read",
    "employees.create",
    "employees.update",
    "employees.delete",
    "employees.export",
    "finance.read",
    "finance.create",
    "finance.update",
    "finance.delete",
    "finance.export",
    "rental.read",
    "rental.create",
    "rental.update",
    "rental.delete",
    "rental.export",
    "agriculture.read",
    "agriculture.create",
    "agriculture.update",
    "agriculture.delete",
    "agriculture.export",
    "reports.full",
    "reports.export",
    "admin.read",
    "admin.create",
    "admin.update",
    "admin.delete",
    "admin.export",
    "settings.read",
    "settings.update"
  ],
  BRANCH_MANAGER: [
    "dashboard.view",
    "pos.use",
    "inventory.read",
    "inventory.create",
    "inventory.update",
    "inventory.delete",
    "inventory.export",
    "purchasing.read",
    "purchasing.create",
    "purchasing.update",
    "purchasing.delete",
    "purchasing.export",
    "employees.read",
    "employees.create",
    "employees.update",
    "employees.delete",
    "employees.export",
    "reports.limited",
    "reports.export"
  ],
  CASHIER: ["pos.use", "inventory.read", "reports.ownShift"]
};

export const MODULE_PERMISSIONS = {
  inventory: {
    read: "inventory.read",
    create: "inventory.create",
    update: "inventory.update",
    delete: "inventory.delete",
    export: "inventory.export"
  },
  purchasing: {
    read: "purchasing.read",
    create: "purchasing.create",
    update: "purchasing.update",
    delete: "purchasing.delete",
    export: "purchasing.export"
  },
  employees: {
    read: "employees.read",
    create: "employees.create",
    update: "employees.update",
    delete: "employees.delete",
    export: "employees.export"
  },
  finance: {
    read: "finance.read",
    create: "finance.create",
    update: "finance.update",
    delete: "finance.delete",
    export: "finance.export"
  },
  rental: {
    read: "rental.read",
    create: "rental.create",
    update: "rental.update",
    delete: "rental.delete",
    export: "rental.export"
  },
  agriculture: {
    read: "agriculture.read",
    create: "agriculture.create",
    update: "agriculture.update",
    delete: "agriculture.delete",
    export: "agriculture.export"
  },
  reports: {
    read: "reports.full",
    create: "reports.full",
    update: "reports.full",
    delete: "reports.full",
    export: "reports.export"
  },
  admin: {
    read: "admin.read",
    create: "admin.create",
    update: "admin.update",
    delete: "admin.delete",
    export: "admin.export"
  },
  settings: {
    read: "settings.read",
    create: "settings.update",
    update: "settings.update",
    delete: "settings.update",
    export: "settings.read"
  }
} satisfies Record<string, Record<"read" | "create" | "update" | "delete" | "export", Permission>>;

export function isActiveRole(role: string | null | undefined): role is Role {
  return ACTIVE_ROLES.includes(role as Role);
}

export function getPermissions(role: string | null | undefined): readonly Permission[] {
  return isActiveRole(role) ? ROLE_PERMISSIONS[role] : [];
}

export function hasPermission(role: string | null | undefined, permission: Permission): boolean {
  return getPermissions(role).includes(permission);
}

export function hasAnyPermission(role: string | null | undefined, permissions: readonly Permission[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

export function reportScope(role: string | null | undefined): ReportScope {
  if (hasPermission(role, "reports.full")) return "full";
  if (hasPermission(role, "reports.limited")) return "limited";
  if (hasPermission(role, "reports.ownShift")) return "ownShift";
  return "none";
}

export function ProtectedRoute({ role, permission, children }: { role: string | null | undefined; permission: Permission; children: ReactNode }) {
  if (!hasPermission(role, permission)) return createElement(Navigate, { to: "/403", replace: true });
  return createElement(Fragment, null, children);
}

export function PermissionGuard({ role, permission, children }: { role: string | null | undefined; permission: Permission; children: ReactNode }) {
  if (!hasPermission(role, permission)) return null;
  return createElement(Fragment, null, children);
}
