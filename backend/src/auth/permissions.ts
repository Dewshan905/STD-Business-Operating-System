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

export type ErpAction = "read" | "create" | "update" | "delete" | "export";
export type DataScope = "all" | "branch" | "own";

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

const moduleGroupByErpModule: Record<string, string> = {
  products: "inventory",
  categories: "inventory",
  brands: "inventory",
  stock: "inventory",
  movements: "inventory",
  locations: "inventory",
  suppliers: "purchasing",
  purchasing: "purchasing",
  employees: "employees",
  attendance: "employees",
  leave: "employees",
  payroll: "employees",
  expenses: "finance",
  bank: "finance",
  shifts: "finance",
  properties: "rental",
  tenants: "rental",
  rent: "rental",
  agriculture: "agriculture",
  sales: "reports",
  customers: "pos",
  branches: "settings",
  users: "admin",
  approvals: "admin",
  notifications: "admin",
  audit: "admin"
};

const actionPermissions: Record<string, Partial<Record<ErpAction, Permission>>> = {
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
    export: "reports.export"
  },
  pos: {
    read: "pos.use",
    create: "pos.use",
    update: "pos.use",
    delete: "pos.use",
    export: "pos.use"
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
};

export function isActiveRole(role: string | undefined | null): role is Role {
  return ACTIVE_ROLES.includes(role as Role);
}

export function hasPermission(role: string | undefined | null, permission: Permission): boolean {
  return isActiveRole(role) && ROLE_PERMISSIONS[role].includes(permission);
}

export function hasAnyPermission(role: string | undefined | null, permissions: readonly Permission[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

export function getErpModuleGroup(module: string): string | undefined {
  return moduleGroupByErpModule[module];
}

export function requiredPermissionForErp(module: string, action: ErpAction): Permission | undefined {
  if (module === "sales" && action === "create") return "pos.use";
  if (module === "branches" && action === "read") return "pos.use";
  const group = getErpModuleGroup(module);
  return group ? actionPermissions[group]?.[action] : undefined;
}

export function canAccessErp(role: string | undefined | null, module: string, action: ErpAction): boolean {
  const permission = requiredPermissionForErp(module, action);
  if (!permission) return false;
  if (hasPermission(role, permission)) return true;
  return action === "read" && module === "sales" && (hasPermission(role, "reports.limited") || hasPermission(role, "reports.ownShift"));
}

export function dataScopeFor(role: string | undefined | null): DataScope | "none" {
  if (role === "OWNER") return "all";
  if (role === "BRANCH_MANAGER") return "branch";
  if (role === "CASHIER") return "own";
  return "none";
}
