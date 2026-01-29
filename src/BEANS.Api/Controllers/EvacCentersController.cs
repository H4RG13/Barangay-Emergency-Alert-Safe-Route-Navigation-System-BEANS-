using BEANS.Application.DTOs;
using BEANS.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace BEANS.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EvacCentersController : ControllerBase
{
    private readonly IEvacCenterService _evacCenterService;
    private readonly ILogger<EvacCentersController> _logger;

    public EvacCentersController(IEvacCenterService evacCenterService, ILogger<EvacCentersController> logger)
    {
        _evacCenterService = evacCenterService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<EvacCenterDto>>> GetAllEvacCenters()
    {
        try
        {
            var centers = await _evacCenterService.GetAllEvacCentersAsync();
            return Ok(centers);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting all evacuation centers");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<EvacCenterDto>> GetEvacCenterById(int id)
    {
        try
        {
            var center = await _evacCenterService.GetEvacCenterByIdAsync(id);
            if (center == null)
                return NotFound();
            return Ok(center);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting evacuation center");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpPost]
    public async Task<ActionResult<EvacCenterDto>> CreateEvacCenter([FromBody] CreateEvacCenterDto dto)
    {
        try
        {
            var center = await _evacCenterService.CreateEvacCenterAsync(dto);
            return CreatedAtAction(nameof(GetEvacCenterById), new { id = center.Id }, center);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating evacuation center");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<EvacCenterDto>> UpdateEvacCenter(int id, [FromBody] UpdateEvacCenterDto dto)
    {
        try
        {
            dto.Id = id;
            var center = await _evacCenterService.UpdateEvacCenterAsync(dto);
            return Ok(center);
        }
        catch (InvalidOperationException ex)
        {
            _logger.LogWarning(ex, "Evacuation center not found");
            return NotFound(ex.Message);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating evacuation center");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteEvacCenter(int id)
    {
        try
        {
            var success = await _evacCenterService.DeleteEvacCenterAsync(id);
            if (!success)
                return NotFound();
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting evacuation center");
            return StatusCode(500, "Internal server error");
        }
    }
}
