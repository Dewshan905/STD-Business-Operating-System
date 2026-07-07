import { PrismaClient, RoleCode, BranchType, PaymentMethod, SaleStatus, StockMovementType } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("ChangeMe#2026", 12);

  const main = await prisma.branch.upsert({
    where: { code: "MAIN" },
    update: {},
    create: { code: "MAIN", name: "STD Main Clothing Store", type: BranchType.RETAIL, address: "Main Street, Sri Lanka", isOpen: true }
  });
  const general = await prisma.branch.upsert({
    where: { code: "GEN" },
    update: {},
    create: { code: "GEN", name: "STD General Retail Store", type: BranchType.RETAIL, address: "Main Street, Sri Lanka", isOpen: true }
  });
  const warehouse = await prisma.branch.upsert({
    where: { code: "WH1" },
    update: {},
    create: { code: "WH1", name: "STD Central Warehouse", type: BranchType.WAREHOUSE, address: "Warehouse Road, Sri Lanka" }
  });

  await prisma.user.upsert({
    where: { email: "owner@std.lk" },
    update: {
      fullName: "STD Owner",
      passwordHash,
      role: RoleCode.OWNER,
      branchId: null,
      isActive: true,
      failedLoginCount: 0,
      lockedUntil: null,
      refreshTokenHash: null
    },
    create: { email: "owner@std.lk", fullName: "STD Owner", passwordHash, role: RoleCode.OWNER }
  });
  await prisma.user.upsert({
    where: { email: "manager@std.lk" },
    update: {
      fullName: "Branch Manager",
      passwordHash,
      role: RoleCode.BRANCH_MANAGER,
      branchId: main.id,
      isActive: true,
      failedLoginCount: 0,
      lockedUntil: null,
      refreshTokenHash: null
    },
    create: { email: "manager@std.lk", fullName: "Branch Manager", passwordHash, role: RoleCode.BRANCH_MANAGER, branchId: main.id }
  });
  await prisma.user.upsert({
    where: { email: "cashier@std.lk" },
    update: {
      fullName: "Main Cashier",
      passwordHash,
      role: RoleCode.CASHIER,
      branchId: main.id,
      isActive: true,
      failedLoginCount: 0,
      lockedUntil: null,
      refreshTokenHash: null
    },
    create: { email: "cashier@std.lk", fullName: "Main Cashier", passwordHash, role: RoleCode.CASHIER, branchId: main.id }
  });

  const clothing = await prisma.category.upsert({
    where: { department_name: { department: "Clothing", name: "Men Shirts" } },
    update: {},
    create: { department: "Clothing", name: "Men Shirts" }
  });
  const generalRetail = await prisma.category.upsert({
    where: { department_name: { department: "General Retail", name: "Household Cleaning" } },
    update: {},
    create: { department: "General Retail", name: "Household Cleaning" }
  });
  const brand = await prisma.brand.upsert({ where: { name: "STD Select" }, update: {}, create: { name: "STD Select" } });

  const shirt = await prisma.product.upsert({
    where: { sku: "CLO-SHT-STD-001-M-BLK" },
    update: {},
    create: {
      sku: "CLO-SHT-STD-001-M-BLK",
      barcode: "STD0000001",
      name: "Men Black Shirt M",
      categoryId: clothing.id,
      brandId: brand.id,
      costPrice: 1200,
      sellingPrice: 1890,
      minimumStock: 10,
      maximumStock: 80,
      reorderPoint: 15
    }
  });
  const cleaner = await prisma.product.upsert({
    where: { sku: "GEN-CLN-LOC-001-1L" },
    update: {},
    create: {
      sku: "GEN-CLN-LOC-001-1L",
      barcode: "STD0000002",
      name: "Floor Cleaner 1L",
      categoryId: generalRetail.id,
      brandId: brand.id,
      costPrice: 350,
      sellingPrice: 590,
      minimumStock: 20,
      maximumStock: 200,
      reorderPoint: 35
    }
  });

  const location = await prisma.warehouseLocation.upsert({
    where: { code: "MAIN-F1-MENS-R01-S01-B01" },
    update: {},
    create: { branchId: main.id, zone: "MENS", rack: "R01", shelf: "S01", bin: "B01", code: "MAIN-F1-MENS-R01-S01-B01" }
  });

  await prisma.stockItem.createMany({
    data: [
      { productId: shirt.id, branchId: main.id, locationId: location.id, quantityOnHand: 8, unitCost: 1200, receivedAt: new Date() },
      { productId: cleaner.id, branchId: general.id, quantityOnHand: 86, unitCost: 350, receivedAt: new Date() },
      { productId: shirt.id, branchId: warehouse.id, quantityOnHand: 120, unitCost: 1180, receivedAt: new Date() }
    ],
    skipDuplicates: true
  });

  await prisma.employee.upsert({
    where: { employeeNo: "EMP-001" },
    update: {},
    create: { employeeNo: "EMP-001", fullName: "Main Branch Manager", position: "Branch Manager", branchId: main.id, monthlySalary: 85000 }
  });

  await prisma.supplier.createMany({
    data: [{ name: "Colombo Wholesale Textiles", phone: "+94 11 000 0000", email: "sales@example.lk", paymentTerms: "30 Days", leadTimeDays: 5 }],
    skipDuplicates: true
  });
  const customer = await prisma.customer.findFirst({ where: { name: "Walk-in Customer" } }) ?? await prisma.customer.create({ data: { name: "Walk-in Customer" } });
  const sale = await prisma.sale.upsert({
    where: { receiptNo: "R-20260627-0001" },
    update: {},
    create: {
      receiptNo: "R-20260627-0001",
      branchId: main.id,
      customerId: customer.id,
      status: SaleStatus.COMPLETED,
      grossAmount: 1890,
      discountAmount: 90,
      netAmount: 1800,
      lines: { create: [{ productId: shirt.id, quantity: 1, unitPrice: 1890, discountAmount: 90, totalAmount: 1800 }] },
      payments: { create: [{ method: PaymentMethod.CASH, amount: 1800 }] }
    }
  });
  const existingMovement = await prisma.stockMovement.findFirst({ where: { referenceNo: sale.receiptNo, productId: shirt.id, type: StockMovementType.SALE } });
  if (!existingMovement) await prisma.stockMovement.create({ data: { productId: shirt.id, sourceBranchId: main.id, type: StockMovementType.SALE, quantity: -1, unitCost: 1200, referenceNo: sale.receiptNo } });
  const existingExpense = await prisma.expense.findFirst({ where: { branchId: main.id, category: "Utilities", description: "Electricity bill pending approval" } });
  if (!existingExpense) await prisma.expense.create({ data: { branchId: main.id, category: "Utilities", description: "Electricity bill pending approval", amount: 18000 } });
  const property = await prisma.rentalProperty.findFirst({ where: { name: "STD Rental Property 1" } }) ?? await prisma.rentalProperty.create({ data: { name: "STD Rental Property 1", address: "Town Center, Sri Lanka", monthlyRent: 75000 } });
  const tenant = await prisma.tenant.findFirst({ where: { name: "Sample Tenant", propertyId: property.id } }) ?? await prisma.tenant.create({ data: { name: "Sample Tenant", phone: "+94 77 000 0000", propertyId: property.id } });
  const existingRent = await prisma.rentLedger.findFirst({ where: { tenantId: tenant.id } });
  if (!existingRent) await prisma.rentLedger.create({ data: { tenantId: tenant.id, dueDate: new Date(), amount: 75000 } });
  const existingHarvest = await prisma.coconutHarvest.findFirst({ where: { harvestDate: new Date("2026-06-20") } });
  if (!existingHarvest) await prisma.coconutHarvest.create({ data: { harvestDate: new Date("2026-06-20"), coconutCount: 1200, income: 96000, expenses: 22000, workerCount: 6 } });
  await prisma.notification.createMany({
    data: [
      { severity: "High", title: "Low stock alert", message: "Men Black Shirt M is below minimum stock at main branch." },
      { severity: "Medium", title: "Expense approval", message: "Electricity bill is waiting for approval." }
    ]
  });
}

main().finally(async () => prisma.$disconnect());
