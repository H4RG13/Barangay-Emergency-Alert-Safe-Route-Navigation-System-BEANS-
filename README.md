# BEANS - Community Hazard Alert & Mapping System

A full-stack application for managing community hazards, emergency alerts, and evacuation centers using real-time mapping and notifications.

## 🏗️ Architecture

- **Backend**: Clean Architecture with ASP.NET Core, Entity Framework Core, MySQL, SignalR
- **Frontend**: React 18, Vite, TailwindCSS, Leaflet Maps, Axios

## 📋 Project Structure

```
BEANS/
├── src/
│   ├── BEANS.Domain/          # Domain entities & value objects
│   ├── BEANS.Application/     # Business logic & DTOs
│   ├── BEANS.Infrastructure/  # EF Core, Repositories, Services
│   └── BEANS.Api/             # Controllers, SignalR Hubs, Program.cs
└── frontend/                  # React + Vite + Tailwind
```

## 🚀 Quick Start

### Prerequisites
- .NET 8 SDK
- Node.js 18+
- MySQL Server
- Visual Studio Code

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd src/BEANS.Api
   ```

2. **Install dependencies**
   ```bash
   dotnet restore
   ```

3. **Update database connection**
   Edit `appsettings.json`:
   ```json
   {
     "ConnectionStrings": {
       "DefaultConnection": "Server=localhost;Database=BEANS;Uid=root;Pwd=your_password;"
     }
   }
   ```

4. **Create database and run migrations**
   ```bash
   cd ../
   dotnet ef migrations add InitialCreate -p BEANS.Infrastructure -s BEANS.Api
   dotnet ef database update -p BEANS.Infrastructure -s BEANS.Api
   ```

5. **Run the API**
   ```bash
   cd BEANS.Api
   dotnet run
   ```
   API will be available at: `https://localhost:7001`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```
   Frontend will be available at: `http://localhost:5173`

## 📚 Features

### Core Features
- **Real-time Alerts**: Send and receive emergency alerts via SignalR
- **Interactive Maps**: Leaflet-based map showing alerts, hazards, and evacuation centers
- **Hazard Management**: Track and categorize hazards (fire, flood, landslide)
- **Evacuation Centers**: Manage evacuation center capacity and locations
- **Admin Dashboard**: Manage all system data

### Key Pages
- **Login/Register**: User authentication
- **Dashboard**: Statistics and system overview
- **Map Page**: Interactive map with real-time markers
- **Alerts**: Browse all active alerts
- **Admin Panel**: 
  - Send New Alerts
  - Manage Hazards (CRUD)
  - Manage Evacuation Centers (CRUD)

## 🔧 Technology Stack

### Backend
- **ASP.NET Core 8**: Web API framework
- **Entity Framework Core**: ORM
- **Pomelo MySQL**: Database provider
- **SignalR**: Real-time communication
- **Clean Architecture**: Separation of concerns

### Frontend
- **React 18**: UI library
- **Vite**: Build tool
- **TailwindCSS**: Styling
- **React Router**: Navigation
- **Axios**: HTTP client
- **Leaflet + React-Leaflet**: Mapping
- **@microsoft/signalr**: SignalR client

## 📊 API Endpoints

### Alerts
```
GET    /api/alerts              # Get all alerts
GET    /api/alerts/{id}         # Get alert by ID
POST   /api/alerts              # Create new alert
PUT    /api/alerts/{id}         # Update alert
DELETE /api/alerts/{id}         # Delete alert
```

### Hazards
```
GET    /api/hazards             # Get all hazards
GET    /api/hazards/{id}        # Get hazard by ID
GET    /api/hazards/category/{category}  # Get by category
POST   /api/hazards             # Create hazard
PUT    /api/hazards/{id}        # Update hazard
DELETE /api/hazards/{id}        # Delete hazard
```

### Evacuation Centers
```
GET    /api/evaccenters         # Get all centers
GET    /api/evaccenters/{id}    # Get center by ID
POST   /api/evaccenters         # Create center
PUT    /api/evaccenters/{id}    # Update center
DELETE /api/evaccenters/{id}    # Delete center
```

### SignalR Hub
```
URL: /hubs/alerts

Methods:
- SendAlert(AlertDto)          # Broadcast alert
- NotifyAlertUpdate(AlertDto)  # Notify update
- NotifyAlertDelete(int)       # Notify deletion

Events:
- ReceiveAlert(AlertDto)       # Receive new alert
- AlertUpdated(AlertDto)       # Alert updated
- AlertDeleted(int)            # Alert deleted
```

## 🔐 Authentication

Currently using fake authentication for demo purposes. To use real authentication:

1. Implement JWT in `BEANS.Api`
2. Add `[Authorize]` attributes to controllers
3. Update `authApi.js` with real endpoints

## 🗄️ Database Schema

### Alerts
- `Id`: Primary Key
- `Message`: Alert text
- `Type`: fire|flood|earthquake
- `Latitude`, `Longitude`: Location
- `CreatedAt`: Timestamp
- `IsActive`: Status flag

### Hazards
- `Id`: Primary Key
- `Name`, `Description`: Information
- `Category`: landslide|flood|fire
- `Latitude`, `Longitude`: Location
- `CreatedAt`: Timestamp

### EvacuationCenters
- `Id`: Primary Key
- `Name`, `Address`: Location details
- `Latitude`, `Longitude`: Coordinates
- `Capacity`, `CurrentOccupancy`: Capacity tracking
- `CreatedAt`: Timestamp

## 🛠️ Development

### Running Tests
```bash
# Backend
dotnet test

# Frontend
npm test
```

### Building for Production
```bash
# Backend
dotnet publish -c Release

# Frontend
npm run build
```

## 📝 Environment Variables

**Frontend (.env files)**
```
VITE_API_URL=https://localhost:7001/api
VITE_SIGNALR_URL=https://localhost:7001/hubs/alerts
```

## 🐛 Troubleshooting

### Database Connection Issues
- Ensure MySQL is running
- Check connection string in `appsettings.json`
- Verify user credentials

### SignalR Connection Failed
- Check CORS settings in `Program.cs`
- Ensure frontend URL is whitelisted
- Verify SignalR URL in environment variables

### Port Already in Use
- Change ports in `launchSettings.json` (backend) or `vite.config.js` (frontend)

## 📜 License

MIT License - Feel free to use for educational purposes

## 👥 Authors

Created for demonstration of Clean Architecture with modern tech stack

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

---

**Last Updated**: January 2026
