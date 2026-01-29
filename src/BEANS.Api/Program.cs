using BEANS.Application.Services;
using BEANS.Infrastructure.Data;
using BEANS.Infrastructure.Repositories;
using BEANS.Infrastructure.Services;
using Microsoft.EntityFrameworkCore;
using BEANS.Api.Hubs;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddSignalR();
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:3000")
              .AllowAnyMethod()
              .AllowAnyHeader()
              .AllowCredentials();
    });
});

// Database
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString))
);

// Dependency Injection
builder.Services.AddScoped<AlertRepository>();
builder.Services.AddScoped<HazardRepository>();
builder.Services.AddScoped<EvacCenterRepository>();

builder.Services.AddScoped<IAlertService, AlertService>();
builder.Services.AddScoped<IHazardService, HazardService>();
builder.Services.AddScoped<IEvacCenterService, EvacCenterService>();

builder.Services.AddLogging();

var app = builder.Build();

// Middleware
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowFrontend");
app.MapControllers();
app.MapHub<AlertsHub>("/hubs/alerts");

// Database migration
using (var scope = app.Services.CreateScope())
{
    var dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    try
    {
        dbContext.Database.Migrate();
        Console.WriteLine("Database migration completed successfully");
    }
    catch (Exception ex)
    {
        Console.WriteLine($"Migration error: {ex.Message}");
    }
}

app.Run();
