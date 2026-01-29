using BEANS.Domain.Entities;
using BEANS.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace BEANS.Infrastructure.Repositories;

public interface IRepository<T> where T : class
{
    Task<IEnumerable<T>> GetAllAsync();
    Task<T?> GetByIdAsync(int id);
    Task<T> AddAsync(T entity);
    Task<T> UpdateAsync(T entity);
    Task<bool> DeleteAsync(int id);
}

public class AlertRepository : IRepository<Alert>
{
    private readonly AppDbContext _context;

    public AlertRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Alert>> GetAllAsync()
    {
        return await _context.Alerts.OrderByDescending(a => a.CreatedAt).ToListAsync();
    }

    public async Task<Alert?> GetByIdAsync(int id)
    {
        return await _context.Alerts.FirstOrDefaultAsync(a => a.Id == id);
    }

    public async Task<Alert> AddAsync(Alert entity)
    {
        entity.CreatedAt = DateTime.UtcNow;
        _context.Alerts.Add(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<Alert> UpdateAsync(Alert entity)
    {
        _context.Alerts.Update(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var alert = await GetByIdAsync(id);
        if (alert is null) return false;
        
        _context.Alerts.Remove(alert);
        await _context.SaveChangesAsync();
        return true;
    }
}

public class HazardRepository : IRepository<Hazard>
{
    private readonly AppDbContext _context;

    public HazardRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<Hazard>> GetAllAsync()
    {
        return await _context.Hazards.OrderByDescending(h => h.CreatedAt).ToListAsync();
    }

    public async Task<Hazard?> GetByIdAsync(int id)
    {
        return await _context.Hazards.FirstOrDefaultAsync(h => h.Id == id);
    }

    public async Task<IEnumerable<Hazard>> GetByCategoryAsync(string category)
    {
        return await _context.Hazards
            .Where(h => h.Category == category)
            .OrderByDescending(h => h.CreatedAt)
            .ToListAsync();
    }

    public async Task<Hazard> AddAsync(Hazard entity)
    {
        entity.CreatedAt = DateTime.UtcNow;
        _context.Hazards.Add(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<Hazard> UpdateAsync(Hazard entity)
    {
        _context.Hazards.Update(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var hazard = await GetByIdAsync(id);
        if (hazard is null) return false;
        
        _context.Hazards.Remove(hazard);
        await _context.SaveChangesAsync();
        return true;
    }
}

public class EvacCenterRepository : IRepository<EvacuationCenter>
{
    private readonly AppDbContext _context;

    public EvacCenterRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<IEnumerable<EvacuationCenter>> GetAllAsync()
    {
        return await _context.EvacuationCenters.OrderBy(ec => ec.Name).ToListAsync();
    }

    public async Task<EvacuationCenter?> GetByIdAsync(int id)
    {
        return await _context.EvacuationCenters.FirstOrDefaultAsync(ec => ec.Id == id);
    }

    public async Task<EvacuationCenter> AddAsync(EvacuationCenter entity)
    {
        entity.CreatedAt = DateTime.UtcNow;
        _context.EvacuationCenters.Add(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<EvacuationCenter> UpdateAsync(EvacuationCenter entity)
    {
        _context.EvacuationCenters.Update(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var center = await GetByIdAsync(id);
        if (center is null) return false;
        
        _context.EvacuationCenters.Remove(center);
        await _context.SaveChangesAsync();
        return true;
    }
}
