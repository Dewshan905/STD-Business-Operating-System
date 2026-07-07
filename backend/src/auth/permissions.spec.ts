import { canAccessErp, dataScopeFor, hasPermission } from "./permissions";

describe("RBAC permissions", () => {
  it("grants owner full business access", () => {
    expect(hasPermission("OWNER", "dashboard.view")).toBe(true);
    expect(hasPermission("OWNER", "finance.read")).toBe(true);
    expect(hasPermission("OWNER", "admin.delete")).toBe(true);
    expect(dataScopeFor("OWNER")).toBe("all");
  });

  it("grants branch manager operational access without owner-only modules", () => {
    expect(hasPermission("BRANCH_MANAGER", "dashboard.view")).toBe(true);
    expect(hasPermission("BRANCH_MANAGER", "purchasing.create")).toBe(true);
    expect(hasPermission("BRANCH_MANAGER", "reports.limited")).toBe(true);
    expect(hasPermission("BRANCH_MANAGER", "finance.read")).toBe(false);
    expect(hasPermission("BRANCH_MANAGER", "admin.read")).toBe(false);
    expect(dataScopeFor("BRANCH_MANAGER")).toBe("branch");
  });

  it("keeps cashier limited to POS, inventory read, and own-shift reports", () => {
    expect(hasPermission("CASHIER", "pos.use")).toBe(true);
    expect(hasPermission("CASHIER", "inventory.read")).toBe(true);
    expect(hasPermission("CASHIER", "inventory.create")).toBe(false);
    expect(hasPermission("CASHIER", "dashboard.view")).toBe(false);
    expect(hasPermission("CASHIER", "reports.ownShift")).toBe(true);
    expect(dataScopeFor("CASHIER")).toBe("own");
  });

  it("authorizes ERP modules by module and action", () => {
    expect(canAccessErp("CASHIER", "products", "read")).toBe(true);
    expect(canAccessErp("CASHIER", "products", "create")).toBe(false);
    expect(canAccessErp("CASHIER", "sales", "create")).toBe(true);
    expect(canAccessErp("CASHIER", "sales", "read")).toBe(true);
    expect(canAccessErp("CASHIER", "branches", "read")).toBe(true);
    expect(canAccessErp("CASHIER", "branches", "update")).toBe(false);
    expect(canAccessErp("BRANCH_MANAGER", "expenses", "read")).toBe(false);
    expect(canAccessErp("OWNER", "expenses", "delete")).toBe(true);
  });
});
