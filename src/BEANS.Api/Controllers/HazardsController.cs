using BEANS.Application.DTOs;
using BEANS.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace BEANS.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class HazardsController : ControllerBase
{
    private readonly IHazardService _hazardService;
    private readonly ILogger<HazardsController> _logger;

    public HazardsController(IHazardService hazardService, ILogger<HazardsController> logger)
    {
        _hazardService = hazardService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<HazardDto>>> GetAllHazards()
    {
        try
        {
            var hazards = await _hazardService.GetAllHazardsAsync();
            return Ok(hazards);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting all hazards");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<HazardDto>> GetHazardById(int id)
    {
        try
        {
            var hazard = await _hazardService.GetHazardByIdAsync(id);
            if (hazard == null)
                return NotFound();
            return Ok(hazard);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting hazard");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpGet("category/{category}")]
    public async Task<ActionResult<IEnumerable<HazardDto>>> GetHazardsByCategory(string category)
    {
        try
        {
            var hazards = await _hazardService.GetHazardsByCategoryAsync(category);
            return Ok(hazards);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting hazards by category");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpPost]
    public async Task<ActionResult<HazardDto>> CreateHazard([FromBody] CreateHazardDto dto)
    {
        try
        {
            var hazard = await _hazardService.CreateHazardAsync(dto);
            return CreatedAtAction(nameof(GetHazardById), new { id = hazard.Id }, hazard);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating hazard");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<HazardDto>> UpdateHazard(int id, [FromBody] UpdateHazardDto dto)
    {
        try
        {
            dto.Id = id;
            var hazard = await _hazardService.UpdateHazardAsync(dto);
            return Ok(hazard);
        }
        catch (InvalidOperationException ex)
        {
            _logger.LogWarning(ex, "Hazard not found");
            return NotFound(ex.Message);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating hazard");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteHazard(int id)
    {
        try
        {
            var success = await _hazardService.DeleteHazardAsync(id);
            if (!success)
                return NotFound();
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting hazard");
            return StatusCode(500, "Internal server error");
        }
    }
}
