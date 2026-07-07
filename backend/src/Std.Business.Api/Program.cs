using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Std.Business.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddInfrastructure(builder.Configuration);
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy => policy.AllowAnyHeader().AllowAnyMethod().AllowAnyOrigin());
});
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddHealthChecks().AddNpgSql(builder.Configuration.GetConnectionString("DefaultConnection") ?? string.Empty);

var signingKey = builder.Configuration["Jwt:SigningKey"] ?? "DevelopmentOnlySigningKeyReplaceInProduction123456789";
builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"] ?? "STD.Business",
            ValidAudience = builder.Configuration["Jwt:Audience"] ?? "STD.Business.Clients",
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(signingKey))
        };
    });
builder.Services.AddAuthorization();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("Frontend");
app.UseAuthentication();
app.UseAuthorization();
app.MapHealthChecks("/health");

var api = app.MapGroup("/api");
api.RequireAuthorization();

api.MapGet("/dashboard/owner", async (Std.Business.Application.IDashboardService dashboard, CancellationToken ct) =>
    Results.Ok(await dashboard.GetOwnerDashboardAsync(ct)));

api.MapGet("/branches", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.Branches.OrderBy(x => x.Code).ToListAsync(ct)));

api.MapGet("/products", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.Products.Include(x => x.Category).Include(x => x.Brand).OrderBy(x => x.Name).ToListAsync(ct)));

api.MapGet("/stock/low", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.StockItems.Include(x => x.Product).Include(x => x.Branch)
        .Where(x => x.Product != null && x.QuantityOnHand <= x.Product.MinimumStock)
        .ToListAsync(ct)));

api.MapGet("/sales", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.Sales.Include(x => x.Branch).OrderByDescending(x => x.CreatedAt).Take(100).ToListAsync(ct)));

api.MapGet("/employees", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.Employees.Include(x => x.Branch).OrderBy(x => x.FullName).ToListAsync(ct)));

api.MapGet("/expenses", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.Expenses.Include(x => x.Branch).OrderByDescending(x => x.CreatedAt).ToListAsync(ct)));

api.MapGet("/rental/properties", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.RentalProperties.OrderBy(x => x.Name).ToListAsync(ct)));

api.MapGet("/agriculture/harvests", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.CoconutHarvests.OrderByDescending(x => x.HarvestDate).ToListAsync(ct)));

api.MapGet("/notifications", async (StdDbContext db, CancellationToken ct) =>
    Results.Ok(await db.Notifications.OrderByDescending(x => x.CreatedAt).Take(50).ToListAsync(ct)));

app.Run();
