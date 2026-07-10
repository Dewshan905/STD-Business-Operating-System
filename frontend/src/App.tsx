import { zodResolver } from "@hookform/resolvers/zod";
import {
  Activity,
  Bell,
  Building2,
  ChartColumn,
  Check,
  ChevronLeft,
  ChevronRight,
  Coins,
  CreditCard,
  Download,
  Edit3,
  Home,
  Leaf,
  LogOut,
  Menu,
  Moon,
  Package,
  Plus,
  Printer,
  Receipt,
  Search,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Sun,
  Trash2,
  Truck,
  Upload,
  Users,
  X
} from "lucide-react";
import { createContext, useContext, useEffect, useMemo, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { useForm } from "react-hook-form";
import { Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import toast from "react-hot-toast";
import { z } from "zod";
import {
  CellContext,
  ColumnDef,
  ColumnResizeMode,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from "@tanstack/react-table";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AuthUser,
  ErpRecord,
  createErpRecord,
  deleteErpRecord,
  exportErpModule,
  getStoredUser,
  listErpModule,
  logout,
  updateErpRecord
} from "./api/client";
import { useOwnerDashboard } from "./hooks/useOwnerDashboard";
import { LoginHome } from "./pages/login/LoginHome";
import { ACTIVE_ROLES, MODULE_PERMISSIONS, PermissionGuard, ProtectedRoute, hasAnyPermission, hasPermission, reportScope, type Permission } from "./rbac";

type FieldType = "text" | "number" | "date" | "select" | "textarea" | "boolean";

type FieldConfig = {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  options?: string[];
};

type ResourceConfig = {
  key: string;
  title: string;
  description: string;
  columns: string[];
  fields: FieldConfig[];
  readonly?: boolean;
};

type SectionPermissions = {
  read: Permission;
  create: Permission;
  update: Permission;
  delete: Permission;
  export: Permission;
};

type ModuleSection = {
  path: string;
  label: string;
  icon: typeof Home;
  resources: ResourceConfig[];
  permissions: SectionPermissions;
};

const roles = [...ACTIVE_ROLES];
const approvalStatuses = ["DRAFT", "PENDING", "APPROVED", "REJECTED", "CANCELLED", "CLOSED"];

const branchFields: FieldConfig[] = [
  { name: "code", label: "Code", required: true },
  { name: "name", label: "Name", required: true },
  { name: "type", label: "Type", type: "select", required: true, options: ["RETAIL", "WAREHOUSE", "RENTAL", "AGRICULTURE", "ONLINE"] },
  { name: "address", label: "Address" },
  { name: "phone", label: "Phone" },
  { name: "isOpen", label: "Open", type: "boolean" },
  { name: "isActive", label: "Active", type: "boolean" }
];

const resources: Record<string, ResourceConfig> = {
  products: {
    key: "products",
    title: "Products",
    description: "SKU, barcode, pricing, tax, reorder controls.",
    columns: ["sku", "barcode", "name", "categoryId", "brandId", "costPrice", "sellingPrice", "minimumStock", "reorderPoint", "isActive"],
    fields: [
      { name: "sku", label: "SKU", required: true },
      { name: "barcode", label: "Barcode", required: true },
      { name: "name", label: "Name", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "categoryId", label: "Category ID", required: true },
      { name: "brandId", label: "Brand ID" },
      { name: "costPrice", label: "Cost Price", type: "number", required: true },
      { name: "sellingPrice", label: "Selling Price", type: "number", required: true },
      { name: "taxRate", label: "Tax Rate", type: "number" },
      { name: "minimumStock", label: "Minimum Stock", type: "number" },
      { name: "maximumStock", label: "Maximum Stock", type: "number" },
      { name: "reorderPoint", label: "Reorder Point", type: "number" },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  categories: {
    key: "categories",
    title: "Categories",
    description: "Department and category hierarchy.",
    columns: ["department", "name", "parentId", "isActive", "createdAt"],
    fields: [
      { name: "department", label: "Department", required: true },
      { name: "name", label: "Name", required: true },
      { name: "parentId", label: "Parent ID" },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  brands: {
    key: "brands",
    title: "Brands",
    description: "Brand registry for inventory and purchasing.",
    columns: ["name", "isActive", "createdAt"],
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  stock: {
    key: "stock",
    title: "Stock",
    description: "Branch stock, batch, location, and cost balances.",
    columns: ["productId", "branchId", "locationId", "batchNo", "quantityOnHand", "quantityReserved", "unitCost", "expiryDate"],
    fields: [
      { name: "productId", label: "Product ID", required: true },
      { name: "branchId", label: "Branch ID", required: true },
      { name: "locationId", label: "Location ID" },
      { name: "batchNo", label: "Batch No" },
      { name: "expiryDate", label: "Expiry Date", type: "date" },
      { name: "quantityOnHand", label: "On Hand", type: "number" },
      { name: "quantityReserved", label: "Reserved", type: "number" },
      { name: "unitCost", label: "Unit Cost", type: "number" },
      { name: "receivedAt", label: "Received At", type: "date" }
    ]
  },
  movements: {
    key: "movements",
    title: "Stock Movements",
    description: "Receiving, sales, transfers, adjustments, and audit movements.",
    columns: ["productId", "sourceBranchId", "targetBranchId", "type", "quantity", "unitCost", "referenceNo", "createdAt"],
    fields: [
      { name: "productId", label: "Product ID", required: true },
      { name: "sourceBranchId", label: "Source Branch ID" },
      { name: "targetBranchId", label: "Target Branch ID" },
      { name: "type", label: "Type", type: "select", required: true, options: ["RECEIVING", "SALE", "RETURN", "TRANSFER_OUT", "TRANSFER_IN", "ADJUSTMENT", "AUDIT", "DAMAGE", "WRITE_OFF"] },
      { name: "quantity", label: "Quantity", type: "number", required: true },
      { name: "unitCost", label: "Unit Cost", type: "number" },
      { name: "referenceNo", label: "Reference No" },
      { name: "notes", label: "Notes", type: "textarea" }
    ]
  },
  locations: {
    key: "locations",
    title: "Warehouse Locations",
    description: "Zone, rack, shelf, bin, and location codes.",
    columns: ["code", "branchId", "zone", "rack", "shelf", "bin", "createdAt"],
    fields: [
      { name: "branchId", label: "Branch ID", required: true },
      { name: "zone", label: "Zone", required: true },
      { name: "rack", label: "Rack", required: true },
      { name: "shelf", label: "Shelf", required: true },
      { name: "bin", label: "Bin" },
      { name: "code", label: "Code", required: true }
    ]
  },
  suppliers: {
    key: "suppliers",
    title: "Suppliers",
    description: "Supplier contacts, payment terms, lead times, and rating.",
    columns: ["name", "phone", "email", "paymentTerms", "leadTimeDays", "rating", "isActive"],
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "phone", label: "Phone" },
      { name: "email", label: "Email" },
      { name: "address", label: "Address", type: "textarea" },
      { name: "paymentTerms", label: "Payment Terms" },
      { name: "leadTimeDays", label: "Lead Time Days", type: "number" },
      { name: "rating", label: "Rating", type: "number" },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  purchasing: {
    key: "purchasing",
    title: "Purchase Orders",
    description: "Supplier purchase orders, receiving status, and expected dates.",
    columns: ["orderNo", "supplierId", "status", "totalAmount", "expectedAt", "createdAt"],
    fields: [
      { name: "orderNo", label: "Order No", required: true },
      { name: "supplierId", label: "Supplier ID", required: true },
      { name: "status", label: "Status", type: "select", options: approvalStatuses },
      { name: "totalAmount", label: "Total Amount", type: "number" },
      { name: "expectedAt", label: "Expected At", type: "date" }
    ]
  },
  employees: {
    key: "employees",
    title: "Employees",
    description: "Employee profiles, positions, salaries, and branch assignment.",
    columns: ["employeeNo", "fullName", "position", "branchId", "monthlySalary", "phone", "nic", "isActive"],
    fields: [
      { name: "employeeNo", label: "Employee No", required: true },
      { name: "fullName", label: "Full Name", required: true },
      { name: "position", label: "Position", required: true },
      { name: "branchId", label: "Branch ID", required: true },
      { name: "monthlySalary", label: "Monthly Salary", type: "number", required: true },
      { name: "phone", label: "Phone" },
      { name: "nic", label: "NIC" },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  attendance: {
    key: "attendance",
    title: "Attendance",
    description: "Daily attendance, check-in, check-out, and status.",
    columns: ["employeeId", "workDate", "checkIn", "checkOut", "status", "notes"],
    fields: [
      { name: "employeeId", label: "Employee ID", required: true },
      { name: "workDate", label: "Work Date", type: "date", required: true },
      { name: "checkIn", label: "Check In", type: "date" },
      { name: "checkOut", label: "Check Out", type: "date" },
      { name: "status", label: "Status", type: "select", required: true, options: ["PRESENT", "ABSENT", "LATE", "HALF_DAY", "LEAVE"] },
      { name: "notes", label: "Notes", type: "textarea" }
    ]
  },
  leave: {
    key: "leave",
    title: "Leave Requests",
    description: "Leave date ranges, reasons, and approval status.",
    columns: ["employeeId", "startDate", "endDate", "reason", "status", "createdAt"],
    fields: [
      { name: "employeeId", label: "Employee ID", required: true },
      { name: "startDate", label: "Start Date", type: "date", required: true },
      { name: "endDate", label: "End Date", type: "date", required: true },
      { name: "reason", label: "Reason", type: "textarea", required: true },
      { name: "status", label: "Status", type: "select", options: approvalStatuses }
    ]
  },
  payroll: {
    key: "payroll",
    title: "Payroll",
    description: "Payroll runs, periods, totals, and approval state.",
    columns: ["periodStart", "periodEnd", "status", "totalGross", "totalNet", "createdAt"],
    fields: [
      { name: "periodStart", label: "Period Start", type: "date", required: true },
      { name: "periodEnd", label: "Period End", type: "date", required: true },
      { name: "status", label: "Status", type: "select", options: approvalStatuses },
      { name: "totalGross", label: "Total Gross", type: "number" },
      { name: "totalNet", label: "Total Net", type: "number" }
    ]
  },
  customers: {
    key: "customers",
    title: "Customers",
    description: "Customer contact details and loyalty points.",
    columns: ["name", "phone", "email", "points", "isActive", "createdAt"],
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "phone", label: "Phone" },
      { name: "email", label: "Email" },
      { name: "points", label: "Points", type: "number" },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  sales: {
    key: "sales",
    title: "Sales History",
    description: "Receipts, customers, cashier, totals, and sale status.",
    columns: ["receiptNo", "branchId", "customerId", "cashierId", "status", "grossAmount", "discountAmount", "taxAmount", "netAmount", "createdAt"],
    fields: [
      { name: "receiptNo", label: "Receipt No", required: true },
      { name: "branchId", label: "Branch ID", required: true },
      { name: "customerId", label: "Customer ID" },
      { name: "cashierId", label: "Cashier ID" },
      { name: "status", label: "Status", type: "select", options: ["HELD", "COMPLETED", "VOIDED", "RETURNED", "EXCHANGED"] },
      { name: "grossAmount", label: "Gross Amount", type: "number", required: true },
      { name: "discountAmount", label: "Discount", type: "number" },
      { name: "taxAmount", label: "Tax", type: "number" },
      { name: "netAmount", label: "Net Amount", type: "number", required: true }
    ]
  },
  expenses: {
    key: "expenses",
    title: "Expenses",
    description: "Branch expenses, approvals, and attachments.",
    columns: ["branchId", "category", "description", "amount", "status", "attachment", "createdAt"],
    fields: [
      { name: "branchId", label: "Branch ID", required: true },
      { name: "category", label: "Category", required: true },
      { name: "description", label: "Description", required: true },
      { name: "amount", label: "Amount", type: "number", required: true },
      { name: "status", label: "Status", type: "select", options: approvalStatuses },
      { name: "attachment", label: "Attachment URL" }
    ]
  },
  bank: {
    key: "bank",
    title: "Bank Accounts",
    description: "Bank accounts and current balances.",
    columns: ["name", "accountNo", "bankName", "currentBalance", "isActive", "createdAt"],
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "accountNo", label: "Account No", required: true },
      { name: "bankName", label: "Bank Name", required: true },
      { name: "currentBalance", label: "Current Balance", type: "number" },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  shifts: {
    key: "shifts",
    title: "Cash Shifts",
    description: "Opening floats, expected cash, counted cash, and variance.",
    columns: ["branchId", "cashierId", "openingFloat", "expectedCash", "countedCash", "variance", "status", "openedAt", "closedAt"],
    fields: [
      { name: "branchId", label: "Branch ID", required: true },
      { name: "cashierId", label: "Cashier ID", required: true },
      { name: "openingFloat", label: "Opening Float", type: "number", required: true },
      { name: "expectedCash", label: "Expected Cash", type: "number" },
      { name: "countedCash", label: "Counted Cash", type: "number" },
      { name: "variance", label: "Variance", type: "number" },
      { name: "status", label: "Status", type: "select", options: approvalStatuses },
      { name: "closedAt", label: "Closed At", type: "date" }
    ]
  },
  properties: {
    key: "properties",
    title: "Rental Properties",
    description: "Rental property profile, rent amount, and active state.",
    columns: ["name", "address", "monthlyRent", "isActive", "createdAt"],
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "address", label: "Address", type: "textarea", required: true },
      { name: "monthlyRent", label: "Monthly Rent", type: "number", required: true },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  tenants: {
    key: "tenants",
    title: "Tenants",
    description: "Tenant contacts, property assignment, and active leases.",
    columns: ["name", "phone", "nic", "propertyId", "isActive", "createdAt"],
    fields: [
      { name: "name", label: "Name", required: true },
      { name: "phone", label: "Phone", required: true },
      { name: "nic", label: "NIC" },
      { name: "propertyId", label: "Property ID", required: true },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  rent: {
    key: "rent",
    title: "Rent Ledger",
    description: "Rent dues, payments, and approval status.",
    columns: ["tenantId", "dueDate", "amount", "paidAmount", "status", "createdAt"],
    fields: [
      { name: "tenantId", label: "Tenant ID", required: true },
      { name: "dueDate", label: "Due Date", type: "date", required: true },
      { name: "amount", label: "Amount", type: "number", required: true },
      { name: "paidAmount", label: "Paid Amount", type: "number" },
      { name: "status", label: "Status", type: "select", options: approvalStatuses }
    ]
  },
  agriculture: {
    key: "agriculture",
    title: "Coconut Harvest",
    description: "Harvest dates, counts, income, expenses, workers, and notes.",
    columns: ["harvestDate", "coconutCount", "income", "expenses", "workerCount", "notes", "createdAt"],
    fields: [
      { name: "harvestDate", label: "Harvest Date", type: "date", required: true },
      { name: "coconutCount", label: "Coconut Count", type: "number", required: true },
      { name: "income", label: "Income", type: "number" },
      { name: "expenses", label: "Expenses", type: "number" },
      { name: "workerCount", label: "Worker Count", type: "number" },
      { name: "notes", label: "Notes", type: "textarea" }
    ]
  },
  branches: { key: "branches", title: "Branches", description: "Branch status, type, contacts, and active state.", columns: ["code", "name", "type", "address", "phone", "isOpen", "isActive"], fields: branchFields },
  users: {
    key: "users",
    title: "Users",
    description: "System users, roles, branches, and account state.",
    columns: ["email", "fullName", "role", "branchId", "lastLoginAt", "isActive"],
    fields: [
      { name: "email", label: "Email", required: true },
      { name: "fullName", label: "Full Name", required: true },
      { name: "passwordHash", label: "Password Hash", required: true },
      { name: "role", label: "Role", type: "select", required: true, options: roles },
      { name: "branchId", label: "Branch ID" },
      { name: "isActive", label: "Active", type: "boolean" }
    ]
  },
  approvals: {
    key: "approvals",
    title: "Approvals",
    description: "Approval queue for expenses, purchasing, payroll, and reversals.",
    columns: ["module", "entityId", "amount", "reason", "status", "requestedBy", "decidedById", "createdAt"],
    fields: [
      { name: "module", label: "Module", required: true },
      { name: "entityId", label: "Entity ID", required: true },
      { name: "amount", label: "Amount", type: "number" },
      { name: "reason", label: "Reason", type: "textarea", required: true },
      { name: "status", label: "Status", type: "select", options: approvalStatuses },
      { name: "requestedBy", label: "Requested By", required: true },
      { name: "decidedById", label: "Decided By ID" }
    ]
  },
  notifications: {
    key: "notifications",
    title: "Notifications",
    description: "Operational alerts and unread messages.",
    columns: ["severity", "title", "message", "isRead", "userId", "createdAt"],
    fields: [
      { name: "severity", label: "Severity", required: true },
      { name: "title", label: "Title", required: true },
      { name: "message", label: "Message", type: "textarea", required: true },
      { name: "isRead", label: "Read", type: "boolean" },
      { name: "userId", label: "User ID" }
    ]
  },
  audit: { key: "audit", title: "Audit Logs", description: "System audit trail.", columns: ["action", "entityName", "entityId", "userId", "branchId", "ipAddress", "createdAt"], fields: [], readonly: true }
};

const sections: ModuleSection[] = [
  { path: "/inventory", label: "Inventory", icon: Package, resources: [resources.products, resources.categories, resources.brands, resources.stock, resources.movements, resources.locations], permissions: MODULE_PERMISSIONS.inventory },
  { path: "/purchasing", label: "Purchasing", icon: Truck, resources: [resources.suppliers, resources.purchasing, resources.movements], permissions: MODULE_PERMISSIONS.purchasing },
  { path: "/employees", label: "Employees", icon: Users, resources: [resources.employees, resources.attendance, resources.leave, resources.payroll], permissions: MODULE_PERMISSIONS.employees },
  { path: "/finance", label: "Finance", icon: Coins, resources: [resources.expenses, resources.bank, resources.shifts, resources.sales], permissions: MODULE_PERMISSIONS.finance },
  { path: "/rental", label: "Rental", icon: Building2, resources: [resources.properties, resources.tenants, resources.rent], permissions: MODULE_PERMISSIONS.rental },
  { path: "/agriculture", label: "Agriculture", icon: Leaf, resources: [resources.agriculture], permissions: MODULE_PERMISSIONS.agriculture },
  { path: "/reports", label: "Reports", icon: ChartColumn, resources: [resources.sales, resources.stock, resources.expenses, resources.payroll, resources.rent, resources.agriculture], permissions: MODULE_PERMISSIONS.reports },
  { path: "/admin", label: "Admin", icon: ShieldCheck, resources: [resources.users, resources.branches, resources.approvals, resources.notifications, resources.audit], permissions: MODULE_PERMISSIONS.admin },
  { path: "/settings", label: "Settings", icon: Settings, resources: [resources.branches, resources.users, resources.notifications], permissions: MODULE_PERMISSIONS.settings }
];

const baseNav = [
  { to: "/dashboard", label: "Dashboard", icon: Home, permissions: ["dashboard.view"] as const },
  { to: "/pos", label: "POS", icon: ShoppingCart, permissions: ["pos.use"] as const }
];

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState(localStorage.getItem("std_theme") ?? "system");

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("dark", dark);
    };
    apply();
    localStorage.setItem("std_theme", theme);
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

const ThemeContext = createContext<{ theme: string; setTheme: (theme: string) => void }>({ theme: "system", setTheme: () => undefined });

function ThemeToggle() {
  const { theme, setTheme } = useContext(ThemeContext);
  const modes = [
    { value: "light", icon: Sun, label: "Light" },
    { value: "dark", icon: Moon, label: "Dark" },
    { value: "system", icon: Activity, label: "System" }
  ];
  return (
    <div className="flex rounded border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-900">
      {modes.map((mode) => (
        <button
          key={mode.value}
          onClick={() => setTheme(mode.value)}
          className={`flex h-8 w-8 items-center justify-center rounded ${theme === mode.value ? "bg-leaf text-white" : "text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`}
          title={mode.label}
        >
          <mode.icon size={16} />
        </button>
      ))}
    </div>
  );
}

function Shell() {
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());
  const [collapsed, setCollapsed] = useState(localStorage.getItem("std_sidebar_collapsed") === "true");
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const visibleSections = useMemo(() => sections.filter((section) => canReadSection(user?.role, section)), [user?.role]);
  const nav = useMemo(() => [
    ...baseNav.filter((item) => hasAnyPermission(user?.role, item.permissions)),
    ...visibleSections.map((section) => ({ to: section.path, label: section.label, icon: section.icon }))
  ], [user?.role, visibleSections]);

  useEffect(() => setMobileOpen(false), [location.pathname]);
  useEffect(() => localStorage.setItem("std_sidebar_collapsed", String(collapsed)), [collapsed]);

  if (!user) return <LoginHome onLogin={setUser} />;

  return (
    <div className="min-h-screen bg-cloud text-ink dark:bg-slate-950 dark:text-slate-100">
      <aside className={`${mobileOpen ? "translate-x-0" : "-translate-x-full"} fixed inset-y-0 left-0 z-30 w-72 border-r border-slate-200 bg-white transition-transform dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${collapsed ? "lg:w-20" : "lg:w-72"}`}>
        <div className="flex h-16 items-center gap-3 border-b border-slate-200 px-5 dark:border-slate-800">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-leaf text-white"><Activity size={22} /></div>
          {!collapsed && <div><p className="text-sm font-semibold uppercase text-leaf">STD Group</p><h1 className="text-base font-bold">Business ERP</h1></div>}
        </div>
        <nav className="space-y-1 p-3">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              title={item.label}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition ${isActive ? "bg-leaf text-white" : "text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`
              }
            >
              <item.icon size={18} />
              {!collapsed && item.label}
            </NavLink>
          ))}
        </nav>
        <button onClick={() => setCollapsed(!collapsed)} className="absolute bottom-4 right-4 hidden h-9 w-9 items-center justify-center rounded border border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900 lg:flex" title="Collapse sidebar">
          {collapsed ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
        </button>
      </aside>

      {mobileOpen && <button className="fixed inset-0 z-20 bg-black/30 lg:hidden" onClick={() => setMobileOpen(false)} title="Close menu" />}

      <main className={`transition-all ${collapsed ? "lg:pl-20" : "lg:pl-72"}`}>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button onClick={() => setMobileOpen(true)} className="flex h-10 w-10 items-center justify-center rounded border border-slate-200 dark:border-slate-700 lg:hidden" title="Menu"><Menu size={20} /></button>
              <GlobalSearch role={user.role} />
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <PermissionGuard role={user.role} permission="admin.read"><NotificationPanel /></PermissionGuard>
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold">{user.fullName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">{user.role}</p>
            </div>
            <button
              onClick={() => {
                logout();
                setUser(null);
              }}
              className="flex h-10 w-10 items-center justify-center rounded border border-slate-200 dark:border-slate-700"
              title="Logout"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>
        <div className="p-4 lg:p-8">
          <Routes>
            <Route path="/" element={<Navigate to={nav[0]?.to ?? "/403"} replace />} />
            <Route path="/dashboard" element={<ProtectedRoute role={user.role} permission="dashboard.view"><Dashboard role={user.role} /></ProtectedRoute>} />
            <Route path="/pos" element={<ProtectedRoute role={user.role} permission="pos.use"><Pos user={user} /></ProtectedRoute>} />
            {sections.map((section) => <Route key={section.path} path={section.path} element={canReadSection(user.role, section) ? <SectionPage section={section} role={user.role} /> : <Navigate to="/403" replace />} />)}
            <Route path="/403" element={<ForbiddenPage />} />
            <Route path="*" element={<Navigate to={nav[0]?.to ?? "/403"} replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

function Dashboard({ role }: { role: string }) {
  const { data, isLoading, isError } = useOwnerDashboard();
  const branches = useQuery({ queryKey: ["erp", "branches", "dashboard"], queryFn: () => listErpModule("branches", { take: 20 }) });
  const sales = useQuery({ queryKey: ["erp", "sales", "dashboard"], queryFn: () => listErpModule("sales", { take: 10 }) });
  const stock = useQuery({ queryKey: ["erp", "stock", "dashboard"], queryFn: () => listErpModule("stock", { take: 10 }) });

  const cards = [
    { label: "Today's Sales", value: money(data?.todaySales), icon: Receipt, permission: "dashboard.view" as Permission },
    { label: "Monthly Sales", value: money(data?.monthSales), icon: ChartColumn, permission: "dashboard.view" as Permission },
    { label: "Inventory Value", value: money(sumRows(stock.data, "unitCost", "quantityOnHand")), icon: Package, permission: "inventory.read" as Permission },
    { label: "Low Stock", value: String(data?.lowStockItems ?? 0), icon: Package, permission: "inventory.read" as Permission },
    { label: "Pending Approvals", value: String(data?.pendingApprovals ?? 0), icon: ShieldCheck, permission: "admin.read" as Permission },
    { label: "Open Branches", value: String(data?.openBranches ?? 0), icon: Building2, permission: "dashboard.view" as Permission },
    { label: "Rental Income Due", value: money(data?.rentalDue), icon: Home, permission: "rental.read" as Permission },
    { label: "Coconut Profit", value: money(data?.agricultureProfit), icon: Leaf, permission: "agriculture.read" as Permission }
  ].filter((card) => hasPermission(role, card.permission));

  if (isError) return <ErrorState title="Dashboard unavailable" detail="Sign in with an owner, manager, or admin account and confirm the backend is running." />;

  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Owner dashboard" title="Business health in five seconds" />
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-md border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-slate-400">{card.label}</p>
              <card.icon className="text-leaf" size={18} />
            </div>
            <p className="mt-3 text-2xl font-bold">{isLoading ? "Loading..." : card.value}</p>
          </div>
        ))}
      </section>
      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <Panel title="Recent sales">
          <MiniTable rows={sales.data ?? []} columns={["receiptNo", "status", "netAmount", "createdAt"]} />
        </Panel>
        <Panel title="Branch status">
          <MiniTable rows={branches.data ?? []} columns={["code", "name", "type", "isOpen"]} />
        </Panel>
      </section>
      <Panel title="Inventory snapshot">
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={(stock.data ?? []).map((row) => ({ name: short(String(row.productId ?? "Stock")), quantity: Number(row.quantityOnHand ?? 0) }))}>
              <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quantity" fill="#1f7a5a" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Panel>

      {role === "OWNER" && data?.branchEarnings?.length ? (
        <section>
          <h2 className="mb-4 text-lg font-semibold">
            Shop Performance
          </h2>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {data.branchEarnings.map((branch) => (
              <div
                key={branch.id}
                className="rounded-md border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <h3 className="font-semibold text-lg">
                  {branch.name}
                </h3>

                <div className="mt-3">
                  <p className="text-sm text-slate-500">
                    Today's Sales
                  </p>
                  <p className="text-xl font-bold">
                    {money(branch.todaySales)}
                  </p>
                </div>

                <div className="mt-3">
                  <p className="text-sm text-slate-500">
                    Monthly Sales
                  </p>
                  <p className="text-xl font-bold text-green-600">
                    {money(branch.monthSales)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function Pos({ user }: { user: AuthUser }) {
  const queryClient = useQueryClient();
  const products = useQuery({ queryKey: ["erp", "products", "pos"], queryFn: () => listErpModule("products", { take: 100 }) });
  const branches = useQuery({ queryKey: ["erp", "branches", "pos"], queryFn: () => listErpModule("branches", { take: 50 }) });
  const customers = useQuery({ queryKey: ["erp", "customers", "pos"], queryFn: () => listErpModule("customers", { take: 50 }) });
  const [cart, setCart] = useState<Array<ErpRecord & { qty: number }>>([]);
  const [branchId, setBranchId] = useState(user.branchId ?? "");
  const [customerId, setCustomerId] = useState("");
  const [discount, setDiscount] = useState(0);

  const gross = cart.reduce((sum, item) => sum + Number(item.sellingPrice ?? 0) * item.qty, 0);
  const net = Math.max(gross - discount, 0);
  const checkout = useMutation({
    mutationFn: () => createErpRecord("sales", {
      receiptNo: `R-${Date.now()}`,
      branchId,
      customerId: customerId || undefined,
      cashierId: user.id,
      status: "COMPLETED",
      grossAmount: gross,
      discountAmount: discount,
      taxAmount: 0,
      netAmount: net
    }),
    onSuccess: () => {
      toast.success("Sale recorded");
      setCart([]);
      setDiscount(0);
      queryClient.invalidateQueries({ queryKey: ["erp", "sales"] });
    },
    onError: () => toast.error("Checkout failed")
  });

  return (
    <div className="grid gap-6 xl:grid-cols-[1.3fr_.7fr]">
      <Panel title="Products">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {(products.data ?? []).map((item) => (
            <button key={item.id} onClick={() => addToCart(item, setCart)} className="rounded-md border border-slate-200 p-4 text-left hover:border-leaf hover:bg-emerald-50 dark:border-slate-800 dark:hover:bg-slate-800">
              <Package className="mb-3 text-leaf" size={22} />
              <p className="font-semibold">{String(item.name ?? "Product")}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{String(item.sku ?? item.id)}</p>
              <p className="mt-3 font-bold">{money(item.sellingPrice)}</p>
            </button>
          ))}
        </div>
      </Panel>
      <Panel title="Current bill">
        <label className="text-sm font-medium">Branch</label>
        <select value={branchId} onChange={(event) => setBranchId(event.target.value)} className="mt-2 h-10 w-full rounded border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950">
          <option value="">Select branch</option>
          {(branches.data ?? []).map((branch) => <option key={branch.id} value={branch.id}>{String(branch.name ?? branch.code)}</option>)}
        </select>
        <label className="mt-4 block text-sm font-medium">Customer</label>
        <select value={customerId} onChange={(event) => setCustomerId(event.target.value)} className="mt-2 h-10 w-full rounded border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950">
          <option value="">Walk-in customer</option>
          {(customers.data ?? []).map((customer) => <option key={customer.id} value={customer.id}>{String(customer.name)}</option>)}
        </select>
        <div className="mt-4 space-y-3">
          {cart.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-3 rounded border border-slate-200 p-3 dark:border-slate-800">
              <div><p className="font-medium">{String(item.name)}</p><p className="text-sm text-slate-500">{money(item.sellingPrice)} x {item.qty}</p></div>
              <button onClick={() => removeFromCart(item.id, setCart)} className="flex h-8 w-8 items-center justify-center rounded text-red-600" title="Remove"><Trash2 size={16} /></button>
            </div>
          ))}
        </div>
        <label className="mt-4 block text-sm font-medium">Discount</label>
        <input type="number" value={discount} onChange={(event) => setDiscount(Number(event.target.value))} className="mt-2 h-10 w-full rounded border border-slate-200 bg-white px-3 dark:border-slate-700 dark:bg-slate-950" />
        <div className="mt-4 space-y-2 text-sm">
          <Line label="Subtotal" value={money(gross)} />
          <Line label="Discount" value={money(discount)} />
          <Line label="Net total" value={money(net)} strong />
        </div>
        <button disabled={!cart.length || !branchId || checkout.isPending} onClick={() => checkout.mutate()} className="mt-6 flex h-11 w-full items-center justify-center rounded bg-leaf font-semibold text-white disabled:opacity-50">
          <CreditCard className="mr-2" size={18} /> Checkout
        </button>
      </Panel>
    </div>
  );
}

function SectionPage({ section, role }: { section: ModuleSection; role: string }) {
  const scope = section.path === "/reports" ? reportScope(role) : "full";
  const visibleResources = section.path === "/reports" && scope !== "full" ? section.resources.filter((resource) => resource.key === "sales") : section.resources;
  const [active, setActive] = useState(visibleResources[0].key);
  const resource = visibleResources.find((item) => item.key === active) ?? visibleResources[0];

  useEffect(() => {
    if (!visibleResources.some((item) => item.key === active)) setActive(visibleResources[0].key);
  }, [active, visibleResources]);

  return (
    <div className="space-y-6">
      <PageTitle eyebrow="STD Business System" title={section.label} />
      {section.path === "/reports" && <p className="text-sm text-slate-500 dark:text-slate-400">Report scope: {scope === "ownShift" ? "Own shift only" : scope === "limited" ? "Branch reports" : "Full reports"}</p>}
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-2 dark:border-slate-800">
        {visibleResources.map((item) => (
          <button key={item.key} onClick={() => setActive(item.key)} className={`whitespace-nowrap rounded px-3 py-2 text-sm font-medium ${active === item.key ? "bg-leaf text-white" : "bg-white text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"}`}>
            {item.title}
          </button>
        ))}
      </div>
      <ResourcePanel resource={resource} permissions={section.permissions} role={role} />
    </div>
  );
}

function ResourcePanel({ resource, permissions, role }: { resource: ResourceConfig; permissions: SectionPermissions; role: string }) {
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<ErpRecord | null>(null);
  const query = useQuery({ queryKey: ["erp", resource.key, search], queryFn: () => listErpModule(resource.key, { take: 100, search: search || undefined }), retry: 2 });
  const canCreate = !resource.readonly && hasPermission(role, permissions.create);

  return (
    <Panel title={resource.title} action={canCreate && <button onClick={() => setEditing({ id: "" })} className="flex h-10 items-center gap-2 rounded bg-leaf px-3 text-sm font-semibold text-white"><Plus size={16} /> New</button>}>
      <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">{resource.description}</p>
      <DataTable resource={resource} permissions={permissions} role={role} rows={query.data ?? []} loading={query.isLoading} search={search} onSearch={setSearch} onEdit={setEditing} />
      {query.isError && <ErrorState title="Could not load records" detail={`The ${resource.title} API returned an error.`} />}
      {editing && <RecordDialog resource={resource} record={editing.id ? editing : null} onClose={() => setEditing(null)} />}
    </Panel>
  );
}

function DataTable({ resource, permissions, role, rows, loading, search, onSearch, onEdit }: { resource: ResourceConfig; permissions: SectionPermissions; role: string; rows: ErpRecord[]; loading: boolean; search: string; onSearch: (value: string) => void; onEdit: (record: ErpRecord) => void }) {
  const queryClient = useQueryClient();
  const [sorting, setSorting] = useState<SortingState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [columnResizeMode] = useState<ColumnResizeMode>("onChange");
  const canUpdate = !resource.readonly && hasPermission(role, permissions.update);
  const canDelete = !resource.readonly && hasPermission(role, permissions.delete);
  const remove = useMutation({
    mutationFn: (record: ErpRecord) => deleteErpRecord(resource.key, record.id),
    onSuccess: () => {
      toast.success("Record deleted");
      queryClient.invalidateQueries({ queryKey: ["erp", resource.key] });
    },
    onError: () => toast.error("Delete failed")
  });

  const columns = useMemo<ColumnDef<ErpRecord>[]>(() => [
    ...resource.columns.map((key) => ({
      accessorKey: key,
      header: humanize(key),
      cell: (info: CellContext<ErpRecord, unknown>) => formatValue(info.getValue())
    })),
    {
      id: "actions",
      header: "",
      size: 96,
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-1">
          {canUpdate && <button onClick={() => onEdit(row.original)} className="flex h-8 w-8 items-center justify-center rounded hover:bg-slate-100 dark:hover:bg-slate-800" title="Edit"><Edit3 size={15} /></button>}
          {canDelete && <button onClick={() => remove.mutate(row.original)} className="flex h-8 w-8 items-center justify-center rounded text-red-600 hover:bg-red-50 dark:hover:bg-red-950" title="Delete"><Trash2 size={15} /></button>}
        </div>
      )
    }
  ], [resource, onEdit, remove, canUpdate, canDelete]);

  const table = useReactTable({
    data: rows,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    columnResizeMode
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative min-w-64 flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 text-slate-400" size={17} />
          <input value={search} onChange={(event) => onSearch(event.target.value)} className="h-10 w-full rounded border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none focus:border-leaf dark:border-slate-700 dark:bg-slate-950" placeholder={`Search ${resource.title.toLowerCase()}`} />
        </div>
        <input value={globalFilter} onChange={(event) => setGlobalFilter(event.target.value)} className="h-10 rounded border border-slate-200 bg-white px-3 text-sm outline-none focus:border-leaf dark:border-slate-700 dark:bg-slate-950" placeholder="Filter loaded rows" />
        <ExportButtons resource={resource} rows={rows} canExport={hasPermission(role, permissions.export)} />
      </div>
      <div className="overflow-x-auto rounded border border-slate-200 dark:border-slate-800">
        <table className="w-full min-w-[860px] text-left text-sm" style={{ width: table.getCenterTotalSize() }}>
          <thead className="bg-slate-50 text-slate-500 dark:bg-slate-950 dark:text-slate-400">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="relative border-b border-slate-200 px-3 py-3 font-semibold dark:border-slate-800" style={{ width: header.getSize() }}>
                    <button onClick={header.column.getToggleSortingHandler()} className="text-left">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getIsSorted() === "asc" ? " ↑" : header.column.getIsSorted() === "desc" ? " ↓" : ""}
                    </button>
                    <button onMouseDown={header.getResizeHandler()} onTouchStart={header.getResizeHandler()} className="absolute right-0 top-0 h-full w-1 cursor-col-resize bg-transparent hover:bg-leaf" title="Resize column" />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {loading && <tr><td colSpan={columns.length} className="px-3 py-8 text-center text-slate-500">Loading records...</td></tr>}
            {!loading && table.getRowModel().rows.length === 0 && <tr><td colSpan={columns.length} className="px-3 py-8 text-center text-slate-500">No records found.</td></tr>}
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                {row.getVisibleCells().map((cell) => <td key={cell.id} className="max-w-[280px] truncate px-3 py-3">{flexRender(cell.column.columnDef.cell, cell.getContext())}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-slate-500 dark:text-slate-400">{rows.length} loaded records</span>
        <div className="flex items-center gap-2">
          <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} className="rounded border border-slate-200 px-3 py-2 disabled:opacity-50 dark:border-slate-700">Previous</button>
          <span>Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount() || 1}</span>
          <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} className="rounded border border-slate-200 px-3 py-2 disabled:opacity-50 dark:border-slate-700">Next</button>
        </div>
      </div>
    </div>
  );
}

function RecordDialog({ resource, record, onClose }: { resource: ResourceConfig; record: ErpRecord | null; onClose: () => void }) {
  const queryClient = useQueryClient();
  const schema = z.object(Object.fromEntries(resource.fields.map((field) => [field.name, field.required ? z.any().refine((value) => value !== "" && value !== undefined, `${field.label} is required`) : z.any().optional()])));
  const form = useForm<Record<string, unknown>>({
    resolver: zodResolver(schema),
    defaultValues: Object.fromEntries(resource.fields.map((field) => [field.name, toInputValue(record?.[field.name], field)]))
  });
  const save = useMutation({
    mutationFn: (values: Record<string, unknown>) => {
      const payload = normalizePayload(values, resource.fields);
      return record ? updateErpRecord(resource.key, record.id, payload) : createErpRecord(resource.key, payload);
    },
    onSuccess: () => {
      toast.success(record ? "Record updated" : "Record created");
      queryClient.invalidateQueries({ queryKey: ["erp", resource.key] });
      onClose();
    },
    onError: () => toast.error("Save failed")
  });

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 p-4">
      <form onSubmit={form.handleSubmit((values) => save.mutate(values))} className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-md border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-lg font-bold">{record ? `Edit ${resource.title}` : `New ${resource.title}`}</h3>
          <button type="button" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded hover:bg-slate-100 dark:hover:bg-slate-800" title="Close"><X size={18} /></button>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {resource.fields.map((field) => (
            <label key={field.name} className={field.type === "textarea" ? "md:col-span-2" : ""}>
              <span className="text-sm font-medium">{field.label}</span>
              <FieldInput field={field} register={form.register} />
              {form.formState.errors[field.name] && <span className="mt-1 block text-xs text-red-600">{String(form.formState.errors[field.name]?.message)}</span>}
            </label>
          ))}
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded border border-slate-200 px-4 py-2 dark:border-slate-700">Cancel</button>
          <button disabled={save.isPending} className="rounded bg-leaf px-4 py-2 font-semibold text-white disabled:opacity-60">{save.isPending ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </div>
  );
}

function FieldInput({ field, register }: { field: FieldConfig; register: ReturnType<typeof useForm>["register"] }) {
  const base = "mt-2 w-full rounded border border-slate-200 bg-white px-3 text-sm outline-none focus:border-leaf dark:border-slate-700 dark:bg-slate-950";
  if (field.type === "textarea") return <textarea className={`${base} min-h-24 py-2`} {...register(field.name)} />;
  if (field.type === "select") return <select className={`${base} h-10`} {...register(field.name)}><option value="">Select</option>{field.options?.map((option) => <option key={option} value={option}>{option}</option>)}</select>;
  if (field.type === "boolean") return <input type="checkbox" className="mt-3 h-5 w-5 rounded border-slate-300 text-leaf" {...register(field.name)} />;
  return <input type={field.type === "number" ? "number" : field.type === "date" ? "datetime-local" : "text"} className={`${base} h-10`} {...register(field.name)} />;
}

function ExportButtons({ resource, rows, canExport }: { resource: ResourceConfig; rows: ErpRecord[]; canExport: boolean }) {
  const download = async (format: "csv" | "xlsx") => {
    const apiRows = await exportErpModule(resource.key, format).catch(() => rows);
    const csv = toCsv(apiRows, resource.columns);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${resource.key}.${format === "xlsx" ? "xls" : "csv"}`;
    anchor.click();
    URL.revokeObjectURL(url);
  };
  if (!canExport) return null;
  return (
    <>
      <button onClick={() => download("csv")} className="flex h-10 items-center gap-2 rounded border border-slate-200 px-3 text-sm dark:border-slate-700" title="CSV export"><Download size={16} /> CSV</button>
      <button onClick={() => download("xlsx")} className="flex h-10 items-center gap-2 rounded border border-slate-200 px-3 text-sm dark:border-slate-700" title="Excel export"><Upload size={16} /> Excel</button>
      <button onClick={() => window.print()} className="flex h-10 items-center gap-2 rounded border border-slate-200 px-3 text-sm dark:border-slate-700" title="PDF or print"><Printer size={16} /> Print</button>
    </>
  );
}

function NotificationPanel() {
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const notifications = useQuery({ queryKey: ["erp", "notifications", "panel"], queryFn: () => listErpModule("notifications", { take: 20 }) });
  const unread = (notifications.data ?? []).filter((item) => !item.isRead).length;
  const markRead = useMutation({
    mutationFn: (id: string) => updateErpRecord("notifications", id, { isRead: true }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["erp", "notifications"] })
  });
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative flex h-10 w-10 items-center justify-center rounded border border-slate-200 dark:border-slate-700" title="Notifications">
        <Bell size={19} />
        {unread > 0 && <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral px-1 text-xs font-bold text-white">{unread}</span>}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-md border border-slate-200 bg-white p-3 shadow-xl dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex items-center justify-between"><p className="font-semibold">Notifications</p><button onClick={() => setOpen(false)} title="Close"><X size={16} /></button></div>
          <div className="max-h-96 space-y-2 overflow-y-auto">
            {(notifications.data ?? []).map((item) => (
              <div key={item.id} className="rounded border border-slate-200 p-3 text-sm dark:border-slate-800">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-medium">{String(item.title)}</p>
                  {!item.isRead && <button onClick={() => markRead.mutate(item.id)} className="text-leaf" title="Mark as read"><Check size={16} /></button>}
                </div>
                <p className="mt-1 text-slate-500 dark:text-slate-400">{String(item.message)}</p>
              </div>
            ))}
            {!notifications.data?.length && <p className="py-8 text-center text-sm text-slate-500">No notifications.</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function GlobalSearch({ role }: { role: string }) {
  const [term, setTerm] = useState("");
  const modules = useMemo(() => [
    ...(hasPermission(role, "inventory.read") ? ["products"] : []),
    ...(hasPermission(role, "pos.use") ? ["customers"] : []),
    ...(hasPermission(role, "employees.read") ? ["employees"] : []),
    ...(hasPermission(role, "purchasing.read") ? ["suppliers"] : []),
    ...(reportScope(role) !== "none" ? ["sales"] : []),
    ...(hasPermission(role, "rental.read") ? ["tenants"] : [])
  ], [role]);
  const enabled = term.trim().length >= 2;
  const results = useQuery({
    queryKey: ["global-search", term],
    enabled: enabled && modules.length > 0,
    queryFn: async () => {
      const groups = await Promise.all(modules.map(async (module) => ({ module, rows: await listErpModule(module, { take: 5, search: term }) })));
      return groups.flatMap((group) => group.rows.map((row) => ({ ...row, module: group.module } as ErpRecord & { module: string })));
    }
  });
  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-2.5 text-slate-400" size={18} />
      <input value={term} onChange={(event) => setTerm(event.target.value)} className="h-10 w-[48vw] max-w-lg rounded border border-slate-200 bg-slate-50 pl-10 pr-3 text-sm outline-none focus:border-leaf dark:border-slate-700 dark:bg-slate-950" placeholder="Search products, customers, employees, suppliers, receipts, tenants" />
      {enabled && (
        <div className="absolute mt-2 w-full rounded-md border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-800 dark:bg-slate-900">
          {(results.data ?? []).map((row) => <div key={`${row.module}-${row.id}`} className="rounded px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800"><span className="font-medium">{String(row.name ?? row.fullName ?? row.receiptNo ?? row.sku ?? row.id)}</span><span className="ml-2 text-xs uppercase text-slate-500">{String(row.module)}</span></div>)}
          {results.isLoading && <p className="px-3 py-2 text-sm text-slate-500">Searching...</p>}
          {!results.isLoading && !results.data?.length && <p className="px-3 py-2 text-sm text-slate-500">No matches.</p>}
        </div>
      )}
    </div>
  );
}

function PageTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return <section><p className="text-sm font-semibold uppercase text-leaf">{eyebrow}</p><h2 className="mt-1 text-3xl font-bold">{title}</h2></section>;
}

function Panel({ title, children, action }: { title: string; children: ReactNode; action?: ReactNode }) {
  return <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"><div className="mb-4 flex items-center justify-between gap-4"><h3 className="font-semibold">{title}</h3>{action}</div>{children}</section>;
}

function MiniTable({ rows, columns }: { rows: ErpRecord[]; columns: string[] }) {
  return <div className="overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead className="border-b border-slate-200 text-slate-500 dark:border-slate-800">{columns.map((column) => <th key={column} className="py-3 pr-4">{humanize(column)}</th>)}</thead><tbody>{rows.map((row) => <tr key={row.id} className="border-b border-slate-100 dark:border-slate-800">{columns.map((column) => <td key={column} className="py-3 pr-4">{formatValue(row[column])}</td>)}</tr>)}</tbody></table></div>;
}

function Line({ label, value, strong = false }: { label: string; value: string; strong?: boolean }) {
  return <div className={`flex justify-between ${strong ? "border-t border-slate-200 pt-3 text-lg font-bold dark:border-slate-800" : ""}`}><span>{label}</span><span>{value}</span></div>;
}

function ErrorState({ title, detail }: { title: string; detail: string }) {
  return <div className="rounded border border-red-200 bg-red-50 p-4 text-red-800 dark:border-red-900 dark:bg-red-950 dark:text-red-100"><p className="font-semibold">{title}</p><p className="mt-1 text-sm">{detail}</p></div>;
}

function ForbiddenPage() {
  return <ErrorState title="Access denied" detail="Your role does not have permission to open this area." />;
}

function canReadSection(role: string | null | undefined, section: ModuleSection) {
  if (section.path === "/reports") return reportScope(role) !== "none";
  return hasPermission(role, section.permissions.read);
}

function addToCart(item: ErpRecord, setCart: Dispatch<SetStateAction<Array<ErpRecord & { qty: number }>>>) {
  setCart((current) => {
    const existing = current.find((cartItem) => cartItem.id === item.id);
    if (existing) return current.map((cartItem) => cartItem.id === item.id ? { ...cartItem, qty: cartItem.qty + 1 } : cartItem);
    return [...current, { ...item, qty: 1 }];
  });
}

function removeFromCart(id: string, setCart: Dispatch<SetStateAction<Array<ErpRecord & { qty: number }>>>) {
  setCart((current) => current.flatMap((item) => item.id === id ? (item.qty > 1 ? [{ ...item, qty: item.qty - 1 }] : []) : [item]));
}

function normalizePayload(values: Record<string, unknown>, fields: FieldConfig[]) {
  return Object.fromEntries(fields.map((field) => {
    const value = values[field.name];
    if (value === "" || value === undefined) return [field.name, undefined];
    if (field.type === "number") return [field.name, Number(value)];
    if (field.type === "date") return [field.name, new Date(String(value)).toISOString()];
    if (field.type === "boolean") return [field.name, Boolean(value)];
    return [field.name, value];
  }).filter(([, value]) => value !== undefined));
}

function toInputValue(value: unknown, field: FieldConfig) {
  if (field.type === "boolean") return Boolean(value);
  if (field.type === "date" && value) return String(value).slice(0, 16);
  return value ?? "";
}

function money(value: unknown) {
  return `LKR ${Number(value ?? 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
}

function sumRows(rows: ErpRecord[] | undefined, amountKey: string, quantityKey?: string) {
  return (rows ?? []).reduce((sum, row) => sum + Number(row[amountKey] ?? 0) * Number(quantityKey ? row[quantityKey] ?? 1 : 1), 0);
}

function humanize(value: string) {
  return value.replace(/Id$/, " ID").replace(/([A-Z])/g, " $1").replace(/^./, (char) => char.toUpperCase());
}

function formatValue(value: unknown) {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return value.toLocaleString();
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}T/.test(value)) return new Date(value).toLocaleString();
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

function short(value: string) {
  return value.length > 10 ? `${value.slice(0, 8)}...` : value;
}

function toCsv(rows: ErpRecord[], columns: string[]) {
  const escape = (value: unknown) => `"${String(formatValue(value)).replace(/"/g, '""')}"`;
  return [columns.join(","), ...rows.map((row) => columns.map((column) => escape(row[column])).join(","))].join("\n");
}

export default function App() {
  return <ThemeProvider><Shell /></ThemeProvider>;
}
