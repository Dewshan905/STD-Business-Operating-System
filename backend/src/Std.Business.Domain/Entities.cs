namespace Std.Business.Domain;

public abstract class Entity
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public DateTimeOffset CreatedAt { get; set; } = DateTimeOffset.UtcNow;
    public DateTimeOffset? UpdatedAt { get; set; }
    public bool IsActive { get; set; } = true;
}

public sealed class Branch : Entity
{
    public required string Code { get; set; }
    public required string Name { get; set; }
    public required string Type { get; set; }
    public string? Address { get; set; }
    public bool IsOpen { get; set; }
}

public sealed class AppUser : Entity
{
    public required string Email { get; set; }
    public required string FullName { get; set; }
    public required string PasswordHash { get; set; }
    public required string Role { get; set; }
    public Guid? BranchId { get; set; }
    public Branch? Branch { get; set; }
}

public sealed class Employee : Entity
{
    public required string EmployeeNo { get; set; }
    public required string FullName { get; set; }
    public required string Position { get; set; }
    public Guid BranchId { get; set; }
    public Branch? Branch { get; set; }
    public decimal MonthlySalary { get; set; }
}

public sealed class Category : Entity
{
    public required string Department { get; set; }
    public required string Name { get; set; }
    public string? ParentName { get; set; }
}

public sealed class Brand : Entity
{
    public required string Name { get; set; }
}

public sealed class Product : Entity
{
    public required string Sku { get; set; }
    public required string Barcode { get; set; }
    public required string Name { get; set; }
    public Guid CategoryId { get; set; }
    public Category? Category { get; set; }
    public Guid? BrandId { get; set; }
    public Brand? Brand { get; set; }
    public decimal CostPrice { get; set; }
    public decimal SellingPrice { get; set; }
    public int MinimumStock { get; set; }
    public int MaximumStock { get; set; }
}

public sealed class StockItem : Entity
{
    public Guid ProductId { get; set; }
    public Product? Product { get; set; }
    public Guid BranchId { get; set; }
    public Branch? Branch { get; set; }
    public required string LocationCode { get; set; }
    public int QuantityOnHand { get; set; }
    public int QuantityReserved { get; set; }
}

public sealed class Supplier : Entity
{
    public required string Name { get; set; }
    public string? Phone { get; set; }
    public string? Email { get; set; }
    public string? PaymentTerms { get; set; }
    public int LeadTimeDays { get; set; }
}

public sealed class Customer : Entity
{
    public required string Name { get; set; }
    public string? Phone { get; set; }
    public string? Email { get; set; }
}

public sealed class Sale : Entity
{
    public required string ReceiptNo { get; set; }
    public Guid BranchId { get; set; }
    public Branch? Branch { get; set; }
    public Guid? CustomerId { get; set; }
    public Customer? Customer { get; set; }
    public decimal GrossAmount { get; set; }
    public decimal DiscountAmount { get; set; }
    public decimal NetAmount { get; set; }
    public required string PaymentStatus { get; set; }
    public List<SaleLine> Lines { get; set; } = [];
}

public sealed class SaleLine : Entity
{
    public Guid SaleId { get; set; }
    public Sale? Sale { get; set; }
    public Guid ProductId { get; set; }
    public Product? Product { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal DiscountAmount { get; set; }
}

public sealed class PurchaseOrder : Entity
{
    public required string OrderNo { get; set; }
    public Guid SupplierId { get; set; }
    public Supplier? Supplier { get; set; }
    public required string Status { get; set; }
    public decimal TotalAmount { get; set; }
}

public sealed class Expense : Entity
{
    public Guid BranchId { get; set; }
    public Branch? Branch { get; set; }
    public required string Category { get; set; }
    public required string Description { get; set; }
    public decimal Amount { get; set; }
    public required string Status { get; set; }
}

public sealed class RentalProperty : Entity
{
    public required string Name { get; set; }
    public required string Address { get; set; }
    public decimal MonthlyRent { get; set; }
}

public sealed class Tenant : Entity
{
    public required string Name { get; set; }
    public required string Phone { get; set; }
    public Guid PropertyId { get; set; }
    public RentalProperty? Property { get; set; }
}

public sealed class CoconutHarvest : Entity
{
    public DateOnly HarvestDate { get; set; }
    public int CoconutCount { get; set; }
    public decimal Income { get; set; }
    public decimal Expenses { get; set; }
}

public sealed class Notification : Entity
{
    public required string Severity { get; set; }
    public required string Title { get; set; }
    public required string Message { get; set; }
    public bool IsRead { get; set; }
}

public sealed class AuditLog : Entity
{
    public required string UserEmail { get; set; }
    public required string Action { get; set; }
    public required string EntityName { get; set; }
    public required string EntityId { get; set; }
    public string? Details { get; set; }
}

