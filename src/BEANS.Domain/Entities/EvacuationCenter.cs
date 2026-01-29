namespace BEANS.Domain.Entities;

public class EvacuationCenter
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public double Latitude { get; set; }
    public double Longitude { get; set; }
    public int Capacity { get; set; }
    public int CurrentOccupancy { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
