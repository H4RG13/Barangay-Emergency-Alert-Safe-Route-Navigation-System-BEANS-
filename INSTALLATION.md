# BEANS Installation & Setup Guide

Complete step-by-step guide to get BEANS running on your machine.

## ✅ Prerequisites Checklist

Before starting, ensure you have:
- [ ] .NET 8 SDK installed ([download](https://dotnet.microsoft.com/download/dotnet/8.0))
- [ ] Node.js 18+ ([download](https://nodejs.org/))
- [ ] MySQL Server running ([download](https://dev.mysql.com/downloads/mysql/))
- [ ] Visual Studio Code ([download](https://code.visualstudio.com/))
- [ ] Git installed

## 🔧 Backend Setup (C# / ASP.NET Core)

### Step 1: Navigate to Backend Directory
```bash
cd src/BEANS.Api
```

### Step 2: Restore NuGet Packages
```bash
dotnet restore
```

### Step 3: Configure Database Connection

Edit `appsettings.json` and update the connection string:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=BEANS;Uid=root;Pwd=your_mysql_password;"
  }
}
```

**Example for different environments:**
- **Local**: `Server=localhost;Database=BEANS;Uid=root;Pwd=password;`
- **Docker MySQL**: `Server=mysql;Database=BEANS;Uid=root;Pwd=password;Port=3306;`

### Step 4: Create Database and Run Migrations

From the `src/` directory:
```bash
# Create initial migration
dotnet ef migrations add InitialCreate -p BEANS.Infrastructure -s BEANS.Api

# Apply migration to database
dotnet ef database update -p BEANS.Infrastructure -s BEANS.Api
```

You should see output like:
```
Applying migration '20260128_InitialCreate'.
Done.
```

### Step 5: Verify Database

Connect to MySQL and verify tables were created:
```sql
USE BEANS;
SHOW TABLES;
```

You should see: `Alerts`, `Hazards`, `EvacuationCenters`

### Step 6: Run the Backend

```bash
cd BEANS.Api
dotnet run
```

Expected output:
```
info: Microsoft.Hosting.Lifetime[14]
      Now listening on: https://localhost:7001
info: Microsoft.Hosting.Lifetime[0]
      Application started. Press Ctrl+C to quit.
```

### Step 7: Test API

Open Swagger UI: `https://localhost:7001/swagger`

You should see all three controllers:
- Alerts
- Hazards
- EvacCenters

✅ **Backend is now running!**

---

## 🚀 Frontend Setup (React + Vite + Tailwind)

### Step 1: Navigate to Frontend Directory
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

This installs:
- React 18
- React Router
- Axios
- @microsoft/signalr
- react-leaflet
- tailwindcss
- vite
- ...and more

### Step 3: Verify Environment Variables

Check `.env.development`:
```
VITE_API_URL=https://localhost:7001/api
VITE_SIGNALR_URL=https://localhost:7001/hubs/alerts
```

These should match your backend URL.

### Step 4: Start Development Server
```bash
npm run dev
```

Expected output:
```
  VITE v5.0.0  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Step 5: Open in Browser

Visit: `http://localhost:5173`

You should see the BEANS login page.

✅ **Frontend is now running!**

---

## 🧪 Testing the Application

### Test 1: Login
1. Go to `http://localhost:5173`
2. Login with any email/password (fake auth)
3. You should see the Dashboard

### Test 2: Create an Alert (Admin)
1. Navigate to Admin Panel
2. Click "Send Alerts"
3. Fill in the form:
   - Message: "Test Fire Alert"
   - Type: "fire"
   - Latitude: 12.8566
   - Longitude: 121.0355
4. Click "Send Alert"
5. You should get a success message

### Test 3: View Alerts
1. Go to Alerts page
2. You should see your newly created alert

### Test 4: View Map
1. Go to Map page
2. You should see your alert on the map as a red marker

### Test 5: Add Evacuation Center (Admin)
1. Go to Admin → Evacuation Centers
2. Click "Add Center"
3. Fill in details and submit
4. Center should appear on map as green marker

---

## 🔌 Connecting Backend & Frontend

The frontend communicates with backend via:

### HTTP Requests (Axios)
- Base URL: `https://localhost:7001/api`
- Used for: CRUD operations

### WebSocket (SignalR)
- Hub URL: `https://localhost:7001/hubs/alerts`
- Used for: Real-time alert broadcasting

If you change the backend port, update:
1. Frontend `.env` files
2. Backend `launchSettings.json`

---

## 🐛 Troubleshooting

### Backend Issues

**Error: "Unable to connect to database"**
```
Solution:
1. Ensure MySQL is running: services.msc (Windows) or sudo systemctl status mysql (Linux)
2. Verify credentials in appsettings.json
3. Check database exists: mysql -u root -p BEANS -e "SELECT 1;"
```

**Error: "Address already in use"**
```
Solution:
1. Change port in launchSettings.json (default: 7001)
2. Or kill process: lsof -ti:7001 | xargs kill -9 (Mac/Linux)
```

**Error: "Migration failed"**
```
Solution:
1. Delete BEANS database: DROP DATABASE BEANS;
2. Re-run migrations
3. Check Entity configurations in DbContext
```

### Frontend Issues

**Error: "Cannot find module"**
```
Solution:
npm install
```

**Error: "API connection refused"**
```
Solution:
1. Ensure backend is running: dotnet run
2. Check VITE_API_URL in .env matches backend port
3. Verify CORS is enabled in Program.cs
```

**Error: "Port 5173 already in use"**
```
Solution:
npm run dev -- --port 5174
```

### SignalR Connection Issues

**Error: "WebSocket connection failed"**
```
Solution:
1. Check backend is listening: netstat -an | grep 7001 (Windows)
2. Verify CORS origin includes frontend URL
3. Check browser console for HTTPS warning
```

---

## 📦 NPM Commands (Frontend)

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm preview

# Run linter
npm run lint
```

## 🔨 Dotnet Commands (Backend)

```bash
# Restore packages
dotnet restore

# Build solution
dotnet build

# Run project
dotnet run

# Create migration
dotnet ef migrations add MigrationName

# Apply migrations
dotnet ef database update

# Publish
dotnet publish -c Release
```

---

## 🎯 Next Steps After Setup

1. **Customize Database**
   - Modify entities in `BEANS.Domain/Entities/`
   - Create migrations for your changes

2. **Add Real Authentication**
   - Implement JWT in backend
   - Update `authApi.js` in frontend

3. **Configure Production**
   - Update connection strings for production DB
   - Set up SSL certificates
   - Configure deployment

4. **Add More Features**
   - User roles and permissions
   - Email notifications
   - SMS alerts
   - Mobile app

---

## 📚 Additional Resources

- [ASP.NET Core Docs](https://docs.microsoft.com/en-us/aspnet/core/)
- [Entity Framework Core](https://docs.microsoft.com/en-us/ef/core/)
- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [TailwindCSS](https://tailwindcss.com)
- [Leaflet Maps](https://leafletjs.com)
- [SignalR Documentation](https://docs.microsoft.com/en-us/aspnet/core/signalr/)

---

**Setup Complete!** 🎉

If you encounter any issues, check the troubleshooting section or consult the project README.
