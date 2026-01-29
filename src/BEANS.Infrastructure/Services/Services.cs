using BEANS.Application.DTOs;
using BEANS.Application.Services;
using BEANS.Domain.Entities;
using BEANS.Infrastructure.Repositories;

namespace BEANS.Infrastructure.Services;

public class AlertService : IAlertService
{
    private readonly AlertRepository _repository;

    public AlertService(AlertRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<AlertDto>> GetAllAlertsAsync()
    {
        var alerts = await _repository.GetAllAsync();
        return alerts.Select(MapToDto);
    }

    public async Task<AlertDto?> GetAlertByIdAsync(int id)
    {
        var alert = await _repository.GetByIdAsync(id);
        return alert == null ? null : MapToDto(alert);
    }

    public async Task<AlertDto> CreateAlertAsync(CreateAlertDto dto)
    {
        var alert = new Alert
        {
            Message = dto.Message,
            Type = dto.Type,
            Latitude = dto.Latitude,
            Longitude = dto.Longitude,
            CreatedAt = DateTime.UtcNow,
            IsActive = true
        };

        var created = await _repository.AddAsync(alert);
        return MapToDto(created);
    }

    public async Task<AlertDto> UpdateAlertAsync(UpdateAlertDto dto)
    {
        var alert = await _repository.GetByIdAsync(dto.Id);
        if (alert == null)
            throw new InvalidOperationException($"Alert with ID {dto.Id} not found");

        alert.Message = dto.Message;
        alert.Type = dto.Type;
        alert.IsActive = dto.IsActive;

        var updated = await _repository.UpdateAsync(alert);
        return MapToDto(updated);
    }

    public async Task<bool> DeleteAlertAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }

    private static AlertDto MapToDto(Alert alert) => new()
    {
        Id = alert.Id,
        Message = alert.Message,
        Type = alert.Type,
        Latitude = alert.Latitude,
        Longitude = alert.Longitude,
        CreatedAt = alert.CreatedAt,
        IsActive = alert.IsActive
    };
}

public class HazardService : IHazardService
{
    private readonly HazardRepository _repository;

    public HazardService(HazardRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<HazardDto>> GetAllHazardsAsync()
    {
        var hazards = await _repository.GetAllAsync();
        return hazards.Select(MapToDto);
    }

    public async Task<HazardDto?> GetHazardByIdAsync(int id)
    {
        var hazard = await _repository.GetByIdAsync(id);
        return hazard == null ? null : MapToDto(hazard);
    }

    public async Task<IEnumerable<HazardDto>> GetHazardsByCategoryAsync(string category)
    {
        var hazards = await _repository.GetByCategoryAsync(category);
        return hazards.Select(MapToDto);
    }

    public async Task<HazardDto> CreateHazardAsync(CreateHazardDto dto)
    {
        var hazard = new Hazard
        {
            Name = dto.Name,
            Description = dto.Description,
            Category = dto.Category,
            Latitude = dto.Latitude,
            Longitude = dto.Longitude,
            CreatedAt = DateTime.UtcNow
        };

        var created = await _repository.AddAsync(hazard);
        return MapToDto(created);
    }

    public async Task<HazardDto> UpdateHazardAsync(UpdateHazardDto dto)
    {
        var hazard = await _repository.GetByIdAsync(dto.Id);
        if (hazard == null)
            throw new InvalidOperationException($"Hazard with ID {dto.Id} not found");

        hazard.Name = dto.Name;
        hazard.Description = dto.Description;
        hazard.Category = dto.Category;
        hazard.Latitude = dto.Latitude;
        hazard.Longitude = dto.Longitude;

        var updated = await _repository.UpdateAsync(hazard);
        return MapToDto(updated);
    }

    public async Task<bool> DeleteHazardAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }

    private static HazardDto MapToDto(Hazard hazard) => new()
    {
        Id = hazard.Id,
        Name = hazard.Name,
        Description = hazard.Description,
        Category = hazard.Category,
        Latitude = hazard.Latitude,
        Longitude = hazard.Longitude,
        CreatedAt = hazard.CreatedAt
    };
}

public class EvacCenterService : IEvacCenterService
{
    private readonly EvacCenterRepository _repository;

    public EvacCenterService(EvacCenterRepository repository)
    {
        _repository = repository;
    }

    public async Task<IEnumerable<EvacCenterDto>> GetAllEvacCentersAsync()
    {
        var centers = await _repository.GetAllAsync();
        return centers.Select(MapToDto);
    }

    public async Task<EvacCenterDto?> GetEvacCenterByIdAsync(int id)
    {
        var center = await _repository.GetByIdAsync(id);
        return center == null ? null : MapToDto(center);
    }

    public async Task<EvacCenterDto> CreateEvacCenterAsync(CreateEvacCenterDto dto)
    {
        var center = new EvacuationCenter
        {
            Name = dto.Name,
            Address = dto.Address,
            Latitude = dto.Latitude,
            Longitude = dto.Longitude,
            Capacity = dto.Capacity,
            CurrentOccupancy = 0,
            CreatedAt = DateTime.UtcNow
        };

        var created = await _repository.AddAsync(center);
        return MapToDto(created);
    }

    public async Task<EvacCenterDto> UpdateEvacCenterAsync(UpdateEvacCenterDto dto)
    {
        var center = await _repository.GetByIdAsync(dto.Id);
        if (center == null)
            throw new InvalidOperationException($"Evacuation Center with ID {dto.Id} not found");

        center.Name = dto.Name;
        center.Address = dto.Address;
        center.Capacity = dto.Capacity;
        center.CurrentOccupancy = dto.CurrentOccupancy;

        var updated = await _repository.UpdateAsync(center);
        return MapToDto(updated);
    }

    public async Task<bool> DeleteEvacCenterAsync(int id)
    {
        return await _repository.DeleteAsync(id);
    }

    private static EvacCenterDto MapToDto(EvacuationCenter center) => new()
    {
        Id = center.Id,
        Name = center.Name,
        Address = center.Address,
        Latitude = center.Latitude,
        Longitude = center.Longitude,
        Capacity = center.Capacity,
        CurrentOccupancy = center.CurrentOccupancy,
        CreatedAt = center.CreatedAt
    };
}
