using BEANS.Application.DTOs;
using Microsoft.AspNetCore.SignalR;

namespace BEANS.Api.Hubs;

public class AlertsHub : Hub
{
    private readonly ILogger<AlertsHub> _logger;

    public AlertsHub(ILogger<AlertsHub> logger)
    {
        _logger = logger;
    }

    public override async Task OnConnectedAsync()
    {
        _logger.LogInformation($"Client {Context.ConnectionId} connected to AlertsHub");
        await base.OnConnectedAsync();
    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        _logger.LogInformation($"Client {Context.ConnectionId} disconnected from AlertsHub");
        await base.OnDisconnectedAsync(exception);
    }

    public async Task SendAlert(AlertDto alert)
    {
        _logger.LogInformation($"Broadcasting alert: {alert.Message}");
        await Clients.All.SendAsync("ReceiveAlert", alert);
    }

    public async Task NotifyAlertUpdate(AlertDto alert)
    {
        await Clients.All.SendAsync("AlertUpdated", alert);
    }

    public async Task NotifyAlertDelete(int alertId)
    {
        await Clients.All.SendAsync("AlertDeleted", alertId);
    }
}
