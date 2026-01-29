using Microsoft.EntityFrameworkCore;
using BEANS.Domain.Entities;

namespace BEANS.Infrastructure.Data;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Alert> Alerts { get; set; }
    public DbSet<Hazard> Hazards { get; set; }
    public DbSet<EvacuationCenter> EvacuationCenters { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Alert Configuration
        modelBuilder.Entity<Alert>(entity =>
        {
            entity.HasKey(a => a.Id);
            entity.Property(a => a.Message).IsRequired().HasMaxLength(500);
            entity.Property(a => a.Type).IsRequired().HasMaxLength(50);
            entity.Property(a => a.CreatedAt).HasColumnType("TIMESTAMP").HasDefaultValueSql("CURRENT_TIMESTAMP");
            entity.HasIndex(a => a.CreatedAt);
        });

        // Hazard Configuration
        modelBuilder.Entity<Hazard>(entity =>
        {
            entity.HasKey(h => h.Id);
            entity.Property(h => h.Name).IsRequired().HasMaxLength(100);
            entity.Property(h => h.Description).HasMaxLength(1000);
            entity.Property(h => h.Category).IsRequired().HasMaxLength(50);
            entity.Property(h => h.CreatedAt).HasColumnType("TIMESTAMP").HasDefaultValueSql("CURRENT_TIMESTAMP");
            entity.HasIndex(h => h.Category);
        });

        // EvacuationCenter Configuration
        modelBuilder.Entity<EvacuationCenter>(entity =>
        {
            entity.HasKey(ec => ec.Id);
            entity.Property(ec => ec.Name).IsRequired().HasMaxLength(100);
            entity.Property(ec => ec.Address).IsRequired().HasMaxLength(300);
            entity.Property(ec => ec.Capacity).IsRequired();
            entity.Property(ec => ec.CurrentOccupancy).HasDefaultValue(0);
            entity.Property(ec => ec.CreatedAt).HasColumnType("TIMESTAMP").HasDefaultValueSql("CURRENT_TIMESTAMP");
        });
    }
}
