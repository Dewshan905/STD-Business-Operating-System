using Std.Business.Domain;

namespace Std.Business.Application;

public interface IStdDbContext
{
    IQueryable<Branch> Branches { get; }
    IQueryable<Product> Products { get; }
    IQueryable<StockItem> StockItems { get; }
    IQueryable<Sale> Sales { get; }
    IQueryable<Employee> Employees { get; }
    IQueryable<Expense> Expenses { get; }
    IQueryable<RentalProperty> RentalProperties { get; }
    IQueryable<CoconutHarvest> CoconutHarvests { get; }
    IQueryable<Notification> Notifications { get; }
    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}

public sealed record DashboardSummary(
    decimal TodaySales,
    decimal MonthSales,
    decimal EstimatedGrossProfit,
    int OpenBranches,
    int LowStockItems,
    int PendingApprovals,
    int UnreadAlerts,
    decimal CashPosition,
    decimal RentalDue,
    decimal AgricultureProfit);

public interface IDashboardService
{
    Task<DashboardSummary> GetOwnerDashboardAsync(CancellationToken cancellationToken = default);
}

