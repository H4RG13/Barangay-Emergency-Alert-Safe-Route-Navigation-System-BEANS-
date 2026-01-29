using BEANS.Application.DTOs;
using BEANS.Application.Services;
using Microsoft.AspNetCore.Mvc;

namespace BEANS.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AlertsController : ControllerBase
{
    private readonly IAlertService _alertService;
    private readonly ILogger<AlertsController> _logger;

    public AlertsController(IAlertService alertService, ILogger<AlertsController> logger)
    {
        _alertService = alertService;
        _logger = logger;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<AlertDto>>> GetAllAlerts()
    {
        try
        {
            var alerts = await _alertService.GetAllAlertsAsync();
            return Ok(alerts);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting all alerts");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<AlertDto>> GetAlertById(int id)
    {
        try
        {
            var alert = await _alertService.GetAlertByIdAsync(id);
            if (alert == null)
                return NotFound();
            return Ok(alert);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting alert");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpPost]
    public async Task<ActionResult<AlertDto>> CreateAlert([FromBody] CreateAlertDto dto)
    {
        try
        {
            var alert = await _alertService.CreateAlertAsync(dto);
            return CreatedAtAction(nameof(GetAlertById), new { id = alert.Id }, alert);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating alert");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpPut("{id}")]
    public async Task<ActionResult<AlertDto>> UpdateAlert(int id, [FromBody] UpdateAlertDto dto)
    {
        try
        {
            dto.Id = id;
            var alert = await _alertService.UpdateAlertAsync(dto);
            return Ok(alert);
        }
        catch (InvalidOperationException ex)
        {
            _logger.LogWarning(ex, "Alert not found");
            return NotFound(ex.Message);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating alert");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult> DeleteAlert(int id)
    {
        try
        {
            var success = await _alertService.DeleteAlertAsync(id);
            if (!success)
                return NotFound();
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting alert");
            return StatusCode(500, "Internal server error");
        }
    }
}
