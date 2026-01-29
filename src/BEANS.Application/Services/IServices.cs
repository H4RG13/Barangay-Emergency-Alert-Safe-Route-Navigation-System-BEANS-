using BEANS.Application.DTOs;

namespace BEANS.Application.Services;

public interface IAlertService
{
    Task<IEnumerable<AlertDto>> GetAllAlertsAsync();
    Task<AlertDto?> GetAlertByIdAsync(int id);
    Task<AlertDto> CreateAlertAsync(CreateAlertDto dto);
    Task<AlertDto> UpdateAlertAsync(UpdateAlertDto dto);
    Task<bool> DeleteAlertAsync(int id);
}

public interface IHazardService
{
    Task<IEnumerable<HazardDto>> GetAllHazardsAsync();
    Task<HazardDto?> GetHazardByIdAsync(int id);
    Task<IEnumerable<HazardDto>> GetHazardsByCategoryAsync(string category);
    Task<HazardDto> CreateHazardAsync(CreateHazardDto dto);
    Task<HazardDto> UpdateHazardAsync(UpdateHazardDto dto);
    Task<bool> DeleteHazardAsync(int id);
}

public interface IEvacCenterService
{
    Task<IEnumerable<EvacCenterDto>> GetAllEvacCentersAsync();
    Task<EvacCenterDto?> GetEvacCenterByIdAsync(int id);
    Task<EvacCenterDto> CreateEvacCenterAsync(CreateEvacCenterDto dto);
    Task<EvacCenterDto> UpdateEvacCenterAsync(UpdateEvacCenterDto dto);
    Task<bool> DeleteEvacCenterAsync(int id);
}
