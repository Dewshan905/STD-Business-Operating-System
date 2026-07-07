import { describe, expect, it } from "vitest";
import { hasPermission, reportScope } from ".";

describe("frontend RBAC policy", () => {
  it("matches the active role matrix", () => {
    expect(hasPermission("OWNER", "settings.update")).toBe(true);
    expect(hasPermission("OWNER", "agriculture.delete")).toBe(true);

    expect(hasPermission("BRANCH_MANAGER", "dashboard.view")).toBe(true);
    expect(hasPermission("BRANCH_MANAGER", "employees.update")).toBe(true);
    expect(hasPermission("BRANCH_MANAGER", "finance.read")).toBe(false);
    expect(reportScope("BRANCH_MANAGER")).toBe("limited");

    expect(hasPermission("CASHIER", "pos.use")).toBe(true);
    expect(hasPermission("CASHIER", "inventory.read")).toBe(true);
    expect(hasPermission("CASHIER", "inventory.update")).toBe(false);
    expect(hasPermission("CASHIER", "dashboard.view")).toBe(false);
    expect(reportScope("CASHIER")).toBe("ownShift");
  });
});
