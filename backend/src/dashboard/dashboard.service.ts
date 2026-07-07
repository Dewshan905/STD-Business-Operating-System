import { Injectable } from "@nestjs/common";
import type { Prisma } from "@prisma/client";
import type { CurrentUser } from "../auth/current-user.decorator";
import { dataScopeFor } from "../auth/permissions";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async owner(user: CurrentUser) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const scope = dataScopeFor(user.role);
    const branchWhere = scope === "branch" && user.branchId ? { branchId: user.branchId } : undefined;
    const todaySaleWhere: Prisma.SaleWhereInput = { ...branchWhere, createdAt: { gte: today } };
    const monthSaleWhere: Prisma.SaleWhereInput = { ...branchWhere, createdAt: { gte: monthStart } };
    const stockWhere: Prisma.StockItemWhereInput | undefined = branchWhere ? { branchId: user.branchId, quantityOnHand: { lte: 10 } } : { quantityOnHand: { lte: 10 } };
    const branchCountWhere: Prisma.BranchWhereInput = scope === "branch" && user.branchId ? { id: user.branchId, isOpen: true } : { isOpen: true };
    const notificationWhere: Prisma.NotificationWhereInput = scope === "all" ? { isRead: false } : { isRead: false, userId: user.sub };

    const [todaySales, monthSales, openBranches, lowStockItems, pendingApprovals, unreadAlerts, rentalDue, harvests] = await Promise.all([
      this.prisma.sale.aggregate({ where: todaySaleWhere, _sum: { netAmount: true } }),
      this.prisma.sale.aggregate({ where: monthSaleWhere, _sum: { netAmount: true } }),
      this.prisma.branch.count({ where: branchCountWhere }),
      this.prisma.stockItem.count({ where: stockWhere }),
      scope === "all" ? this.prisma.approval.count({ where: { status: "PENDING" } }) : Promise.resolve(0),
      this.prisma.notification.count({ where: notificationWhere }),
      scope === "all" ? this.prisma.rentLedger.aggregate({ where: { status: "PENDING" }, _sum: { amount: true } }) : Promise.resolve({ _sum: { amount: 0 } }),
      scope === "all" ? this.prisma.coconutHarvest.findMany({ orderBy: { harvestDate: "desc" }, take: 12 }) : Promise.resolve([])
    ]);

    const agricultureProfit = harvests.reduce((sum, item) => sum + Number(item.income) - Number(item.expenses), 0);

    return {
      todaySales: todaySales._sum.netAmount ?? 0,
      monthSales: monthSales._sum.netAmount ?? 0,
      openBranches,
      lowStockItems,
      pendingApprovals,
      unreadAlerts,
      rentalDue: rentalDue._sum.amount ?? 0,
      agricultureProfit,
      scope
    };
  }
}
