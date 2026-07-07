using Std.Business.Application;
using Std.Business.Domain;
using Xunit;

namespace Std.Business.Tests;

public sealed class DashboardServiceTests
{
    [Fact]
    public async Task OwnerDashboardAggregatesCoreBusinessHealth()
    {
        var context = new FakeContext();
        context.BranchRows.Add(new Branch { Code = "MAIN", Name = "Main Shop", Type = "Retail", IsOpen = true });
        context.SaleRows.Add(new Sale { ReceiptNo = "R001", GrossAmount = 1000, NetAmount = 950, PaymentStatus = "Paid" });
        context.NotificationRows.Add(new Notification { Severity = "High", Title = "Low stock", Message = "Test", IsRead = false });

        var service = new DashboardService(context);
        var summary = await service.GetOwnerDashboardAsync();

        Assert.Equal(950, summary.TodaySales);
        Assert.Equal(1, summary.OpenBranches);
        Assert.Equal(1, summary.UnreadAlerts);
    }

    private sealed class FakeContext : IStdDbContext
    {
        public List<Branch> BranchRows { get; } = [];
        public List<Product> ProductRows { get; } = [];
        public List<StockItem> StockRows { get; } = [];
        public List<Sale> SaleRows { get; } = [];
        public List<Employee> EmployeeRows { get; } = [];
        public List<Expense> ExpenseRows { get; } = [];
        public List<RentalProperty> RentalRows { get; } = [];
        public List<CoconutHarvest> HarvestRows { get; } = [];
        public List<Notification> NotificationRows { get; } = [];

        public IQueryable<Branch> Branches => BranchRows.AsQueryable();
        public IQueryable<Product> Products => ProductRows.AsQueryable();
        public IQueryable<StockItem> StockItems => StockRows.AsQueryable();
        public IQueryable<Sale> Sales => SaleRows.AsQueryable();
        public IQueryable<Employee> Employees => EmployeeRows.AsQueryable();
        public IQueryable<Expense> Expenses => ExpenseRows.AsQueryable();
        public IQueryable<RentalProperty> RentalProperties => RentalRows.AsQueryable();
        public IQueryable<CoconutHarvest> CoconutHarvests => HarvestRows.AsQueryable();
        public IQueryable<Notification> Notifications => NotificationRows.AsQueryable();
        public Task<int> SaveChangesAsync(CancellationToken cancellationToken = default) => Task.FromResult(0);
    }
}

