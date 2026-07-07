using Microsoft.EntityFrameworkCore;
using Std.Business.Application;
using Std.Business.Domain;

namespace Std.Business.Infrastructure;

public sealed class StdDbContext(DbContextOptions<StdDbContext> options) : DbContext(options), IStdDbContext
{
    public DbSet<Branch> Branches => Set<Branch>();
    public DbSet<AppUser> Users => Set<AppUser>();
    public DbSet<Employee> Employees => Set<Employee>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Brand> Brands => Set<Brand>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<StockItem> StockItems => Set<StockItem>();
    public DbSet<Supplier> Suppliers => Set<Supplier>();
    public DbSet<Customer> Customers => Set<Customer>();
    public DbSet<Sale> Sales => Set<Sale>();
    public DbSet<SaleLine> SaleLines => Set<SaleLine>();
    public DbSet<PurchaseOrder> PurchaseOrders => Set<PurchaseOrder>();
    public DbSet<Expense> Expenses => Set<Expense>();
    public DbSet<RentalProperty> RentalProperties => Set<RentalProperty>();
    public DbSet<Tenant> Tenants => Set<Tenant>();
    public DbSet<CoconutHarvest> CoconutHarvests => Set<CoconutHarvest>();
    public DbSet<Notification> Notifications => Set<Notification>();
    public DbSet<AuditLog> AuditLogs => Set<AuditLog>();

    IQueryable<Branch> IStdDbContext.Branches => Branches;
    IQueryable<Product> IStdDbContext.Products => Products;
    IQueryable<StockItem> IStdDbContext.StockItems => StockItems;
    IQueryable<Sale> IStdDbContext.Sales => Sales;
    IQueryable<Employee> IStdDbContext.Employees => Employees;
    IQueryable<Expense> IStdDbContext.Expenses => Expenses;
    IQueryable<RentalProperty> IStdDbContext.RentalProperties => RentalProperties;
    IQueryable<CoconutHarvest> IStdDbContext.CoconutHarvests => CoconutHarvests;
    IQueryable<Notification> IStdDbContext.Notifications => Notifications;

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Branch>().HasIndex(x => x.Code).IsUnique();
        modelBuilder.Entity<AppUser>().HasIndex(x => x.Email).IsUnique();
        modelBuilder.Entity<Employee>().HasIndex(x => x.EmployeeNo).IsUnique();
        modelBuilder.Entity<Product>().HasIndex(x => x.Sku).IsUnique();
        modelBuilder.Entity<Product>().HasIndex(x => x.Barcode).IsUnique();
        modelBuilder.Entity<Sale>().HasIndex(x => x.ReceiptNo).IsUnique();
        modelBuilder.Entity<PurchaseOrder>().HasIndex(x => x.OrderNo).IsUnique();

        foreach (var entityType in modelBuilder.Model.GetEntityTypes())
        {
            if (typeof(Entity).IsAssignableFrom(entityType.ClrType))
            {
                modelBuilder.Entity(entityType.ClrType).Property(nameof(Entity.CreatedAt)).IsRequired();
                modelBuilder.Entity(entityType.ClrType).Property(nameof(Entity.IsActive)).HasDefaultValue(true);
            }
        }
    }
}

