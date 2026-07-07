using Std.Business.Domain;

namespace Std.Business.Application;

public sealed class DashboardService(IStdDbContext db) : IDashboardService
{
    public Task<DashboardSummary> GetOwnerDashboardAsync(CancellationToken cancellationToken = default)
    {
        var now = DateTimeOffset.UtcNow;
        var today = new DateTimeOffset(now.Year, now.Month, now.Day, 0, 0, 0, TimeSpan.Zero);
        var monthStart = new DateTimeOffset(now.Year, now.Month, 1, 0, 0, 0, TimeSpan.Zero);

        var todaySales = db.Sales.Where(x => x.CreatedAt >= today).Sum(x => x.NetAmount);
        var monthSales = db.Sales.Where(x => x.CreatedAt >= monthStart).Sum(x => x.NetAmount);
        var estimatedCost = db.Sales
            .Where(x => x.CreatedAt >= monthStart)
            .SelectMany(x => x.Lines)
            .Sum(x => x.Quantity * (x.Product == null ? 0 : x.Product.CostPrice));
        var stockAlerts = db.StockItems.Count(x => x.Product != null && x.QuantityOnHand <= x.Product.MinimumStock);
        var unreadAlerts = db.Notifications.Count(x => !x.IsRead);
        var openBranches = db.Branches.Count(x => x.IsOpen);
        var rentalDue = db.RentalProperties.Where(x => x.IsActive).Sum(x => x.MonthlyRent);
        var agricultureProfit = db.CoconutHarvests.Sum(x => x.Income - x.Expenses);

        var summary = new DashboardSummary(
            todaySales,
            monthSales,
            monthSales - estimatedCost,
            openBranches,
            stockAlerts,
            PendingApprovals: db.Expenses.Count(x => x.Status == "Pending"),
            unreadAlerts,
            CashPosition: todaySales,
            rentalDue,
            agricultureProfit);

        return Task.FromResult(summary);
    }
}
