import { BadRequestException, Injectable } from "@nestjs/common";
import type { CurrentUser } from "../auth/current-user.decorator";
import { canAccessErp, dataScopeFor } from "../auth/permissions";
import { PrismaService } from "../prisma/prisma.service";

type ModelName =
  | "branch" | "user" | "employee" | "attendanceRecord" | "leaveRequest" | "payrollRun"
  | "category" | "brand" | "product" | "warehouseLocation" | "stockItem" | "supplier"
  | "purchaseOrder" | "customer" | "sale" | "cashShift" | "stockMovement" | "expense"
  | "bankAccount" | "rentalProperty" | "tenant" | "rentLedger" | "coconutHarvest"
  | "notification" | "approval" | "auditLog";

const modelMap: Record<string, ModelName> = {
  branches: "branch",
  users: "user",
  employees: "employee",
  attendance: "attendanceRecord",
  leave: "leaveRequest",
  payroll: "payrollRun",
  categories: "category",
  brands: "brand",
  products: "product",
  locations: "warehouseLocation",
  stock: "stockItem",
  suppliers: "supplier",
  purchasing: "purchaseOrder",
  customers: "customer",
  sales: "sale",
  shifts: "cashShift",
  movements: "stockMovement",
  expenses: "expense",
  bank: "bankAccount",
  properties: "rentalProperty",
  tenants: "tenant",
  rent: "rentLedger",
  agriculture: "coconutHarvest",
  notifications: "notification",
  approvals: "approval",
  audit: "auditLog"
};

const searchFields: Partial<Record<ModelName, string[]>> = {
  branch: ["code", "name", "address", "phone"],
  user: ["email", "fullName"],
  employee: ["employeeNo", "fullName", "position", "phone", "nic"],
  category: ["department", "name"],
  brand: ["name"],
  product: ["sku", "barcode", "name", "description"],
  warehouseLocation: ["zone", "rack", "shelf", "bin", "code"],
  supplier: ["name", "phone", "email", "address", "paymentTerms"],
  purchaseOrder: ["orderNo", "status"],
  customer: ["name", "phone", "email"],
  sale: ["receiptNo", "status"],
  cashShift: ["status", "cashierId"],
  stockMovement: ["type", "referenceNo", "notes"],
  expense: ["category", "description", "status"],
  bankAccount: ["name", "accountNo", "bankName"],
  rentalProperty: ["name", "address"],
  tenant: ["name", "phone", "nic"],
  rentLedger: ["status"],
  coconutHarvest: ["notes"],
  notification: ["severity", "title", "message"],
  approval: ["module", "entityId", "reason", "status"],
  auditLog: ["action", "entityName", "entityId", "ipAddress", "userAgent"]
};

const branchScopedModels = new Set<ModelName>(["employee", "stockItem", "sale", "cashShift", "expense", "auditLog"]);

@Injectable()
export class ErpService {
  constructor(private readonly prisma: PrismaService) {}

  modules(user?: CurrentUser) {
    return Object.keys(modelMap)
      .filter((key) => canAccessErp(user?.role, key, "read"))
      .map((key) => ({ key, model: modelMap[key] }));
  }

  async list(module: string, query: { take?: string; skip?: string; search?: string }, user?: CurrentUser) {
    const modelName = this.modelName(module);
    const model = this.delegate(module);
    const take = Math.min(Number(query.take ?? 50), 200);
    const skip = Number(query.skip ?? 0);
    const search = query.search?.trim();
    const fields = search ? searchFields[modelName] ?? [] : [];
    const searchWhere = fields.length
      ? { OR: fields.map((field) => ({ [field]: { contains: search, mode: "insensitive" } })) }
      : undefined;
    const where = this.mergeWhere(searchWhere, this.scopeWhere(modelName, user));
    return model.findMany({ take, skip, where, orderBy: { createdAt: "desc" } });
  }

  async get(module: string, id: string, user?: CurrentUser) {
    const modelName = this.modelName(module);
    return this.delegate(module).findFirstOrThrow({ where: this.mergeWhere({ id }, this.scopeWhere(modelName, user)) });
  }

  async create(module: string, data: Record<string, unknown>, user?: CurrentUser) {
    const modelName = this.modelName(module);
    const record = await this.delegate(module).create({ data: this.applyWriteScope(modelName, data, user) });
    await this.audit(user?.sub, "CREATE", module, record.id, null, record);
    return record;
  }

  async update(module: string, id: string, data: Record<string, unknown>, user?: CurrentUser) {
    const modelName = this.modelName(module);
    const delegate = this.delegate(module);
    const oldValue = await delegate.findFirstOrThrow({ where: this.mergeWhere({ id }, this.scopeWhere(modelName, user)) });
    const record = await delegate.update({ where: { id }, data: this.applyWriteScope(modelName, data, user) });
    await this.audit(user?.sub, "UPDATE", module, id, oldValue, record);
    return record;
  }

  async remove(module: string, id: string, user?: CurrentUser) {
    const modelName = this.modelName(module);
    const delegate = this.delegate(module);
    const oldValue = await delegate.findFirstOrThrow({ where: this.mergeWhere({ id }, this.scopeWhere(modelName, user)) });
    await delegate.delete({ where: { id } });
    await this.audit(user?.sub, "DELETE", module, id, oldValue, null);
    return { id, deleted: true };
  }

  async reverse(module: string, id: string, reason: string, user?: CurrentUser) {
    const modelName = this.modelName(module);
    await this.delegate(module).findFirstOrThrow({ where: this.mergeWhere({ id }, this.scopeWhere(modelName, user)) });
    await this.audit(user?.sub, "REVERSE_REQUESTED", module, id, null, { reason });
    return { module, id, status: "REVERSE_REQUESTED", reason };
  }

  async export(module: string, format: string, user?: CurrentUser) {
    const rows = await this.list(module, { take: "1000" }, user);
    return { module, format, generatedAt: new Date().toISOString(), rows };
  }

  private delegate(module: string): any {
    return (this.prisma as any)[this.modelName(module)];
  }

  private modelName(module: string): ModelName {
    const modelName = modelMap[module];
    if (!modelName) throw new BadRequestException(`Unknown ERP module: ${module}`);
    return modelName;
  }

  private async audit(userId: string | undefined, action: string, entityName: string, entityId: string, oldValue: unknown, newValue: unknown) {
    await this.prisma.auditLog.create({
      data: {
        userId,
        action,
        entityName,
        entityId,
        oldValue: oldValue as never,
        newValue: newValue as never
      }
    });
  }

  private scopeWhere(modelName: ModelName, user?: CurrentUser) {
    if (!user) return undefined;
    const scope = dataScopeFor(user.role);
    if (scope === "all") return undefined;
    if (scope === "own" && modelName === "sale") return { cashierId: user.sub };
    if (scope === "own" && modelName === "cashShift") return { cashierId: user.sub };
    if ((scope === "branch" || scope === "own") && user.branchId && modelName === "branch") return { id: user.branchId };
    if ((scope === "branch" || scope === "own") && user.branchId && modelName === "stockMovement") return { OR: [{ sourceBranchId: user.branchId }, { targetBranchId: user.branchId }] };
    if ((scope === "branch" || scope === "own") && user.branchId && branchScopedModels.has(modelName)) return { branchId: user.branchId };
    return undefined;
  }

  private applyWriteScope(modelName: ModelName, data: Record<string, unknown>, user?: CurrentUser) {
    if (!user) return data;
    const scope = dataScopeFor(user.role);
    if ((scope === "branch" || scope === "own") && user.branchId && modelName === "stockMovement") {
      return { ...data, sourceBranchId: data.sourceBranchId ?? user.branchId };
    }
    if ((scope === "branch" || scope === "own") && user.branchId && branchScopedModels.has(modelName)) {
      return { ...data, branchId: user.branchId };
    }
    return data;
  }

  private mergeWhere(left?: Record<string, unknown>, right?: Record<string, unknown>) {
    if (!left) return right;
    if (!right) return left;
    return { AND: [left, right] };
  }
}
